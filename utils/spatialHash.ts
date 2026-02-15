/**
 * Spatial Hash Grid for O(n) neighbor lookup
 * Optimizes particle connection rendering from O(n²) to O(n) average case
 */

export interface SpatialEntity {
  x: number;
  y: number;
  [key: string]: unknown;
}

export class SpatialHash<T extends SpatialEntity> {
  private cellSize: number;
  private grid: Map<string, T[]>;

  constructor(cellSize: number) {
    this.cellSize = cellSize;
    this.grid = new Map();
  }

  /**
   * Get the cell key for a position
   */
  private getCellKey(x: number, y: number): string {
    const cellX = Math.floor(x / this.cellSize);
    const cellY = Math.floor(y / this.cellSize);
    return `${cellX},${cellY}`;
  }

  /**
   * Clear all entities from the grid
   */
  clear(): void {
    this.grid.clear();
  }

  /**
   * Insert an entity into the grid
   */
  insert(entity: T): void {
    const key = this.getCellKey(entity.x, entity.y);
    const cell = this.grid.get(key);
    if (cell) {
      cell.push(entity);
    } else {
      this.grid.set(key, [entity]);
    }
  }

  /**
   * Insert multiple entities at once (more efficient)
   */
  insertAll(entities: T[]): void {
    for (const entity of entities) {
      this.insert(entity);
    }
  }

  /**
   * Get all potential neighbors within the connection distance
   * Checks the entity's cell and all 8 adjacent cells
   */
  getNearbyEntities(x: number, y: number): T[] {
    const cellX = Math.floor(x / this.cellSize);
    const cellY = Math.floor(y / this.cellSize);
    const nearby: T[] = [];

    // Check 3x3 grid of cells (current + 8 neighbors)
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const key = `${cellX + dx},${cellY + dy}`;
        const cell = this.grid.get(key);
        if (cell) {
          nearby.push(...cell);
        }
      }
    }

    return nearby;
  }

  /**
   * Get neighbors within a specific distance (uses squared distance for performance)
   */
  getNeighborsWithinDistance(entity: T, maxDistance: number): T[] {
    const nearby = this.getNearbyEntities(entity.x, entity.y);
    const maxDistSq = maxDistance * maxDistance;
    const neighbors: T[] = [];

    for (const other of nearby) {
      if (other === entity) continue;

      const dx = entity.x - other.x;
      const dy = entity.y - other.y;
      const distSq = dx * dx + dy * dy;

      if (distSq < maxDistSq) {
        neighbors.push(other);
      }
    }

    return neighbors;
  }
}

/**
 * Squared distance between two points (faster than regular distance)
 */
export function distanceSquared(x1: number, y1: number, x2: number, y2: number): number {
  const dx = x1 - x2;
  const dy = y1 - y2;
  return dx * dx + dy * dy;
}

/**
 * Get connection opacity based on squared distance
 * Avoids Math.sqrt by using squared distances
 */
export function getConnectionOpacity(
  distSq: number,
  maxDistSq: number,
  baseOpacity: number = 0.2
): number {
  // Linear falloff based on squared distance ratio
  // This is slightly different from linear distance falloff but visually similar
  const ratio = distSq / maxDistSq;
  return (1 - Math.sqrt(ratio)) * baseOpacity;
}

/**
 * Pre-calculated constants for common use cases
 */
export const PARTICLE_CONNECTION_DISTANCE = 150;
export const PARTICLE_CONNECTION_DISTANCE_SQ = PARTICLE_CONNECTION_DISTANCE * PARTICLE_CONNECTION_DISTANCE;
