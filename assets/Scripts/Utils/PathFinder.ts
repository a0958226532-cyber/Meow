/**
 * A* 寻路算法
 * 用于顾客在店铺中自动寻路
 */

import { Vec2 } from 'cc';
import { GridManager, CellState } from '../Game/GridManager';

/** 寻路节点 */
interface PathNode {
    x: number;
    y: number;
    g: number;
    h: number;
    f: number;
    parent: PathNode | null;
}

export class PathFinder {
    private gridManager: GridManager;

    constructor(gridManager: GridManager) {
        this.gridManager = gridManager;
    }

    public findPath(startX: number, startY: number, endX: number, endY: number): Vec2[] {
        const openList: PathNode[] = [];
        const closedList: Set<string> = new Set();

        const startNode: PathNode = {
            x: startX,
            y: startY,
            g: 0,
            h: this.heuristic(startX, startY, endX, endY),
            f: 0,
            parent: null
        };
        startNode.f = startNode.g + startNode.h;
        openList.push(startNode);

        while (openList.length > 0) {
            openList.sort((a, b) => a.f - b.f);
            const current = openList.shift()!;

            if (current.x === endX && current.y === endY) {
                return this.buildPath(current);
            }

            closedList.add(`${current.x},${current.y}`);
            const neighbors = this.getNeighbors(current);

            for (const neighbor of neighbors) {
                const neighborKey = `${neighbor.x},${neighbor.y}`;
                if (closedList.has(neighborKey)) continue;
                if (this.gridManager.getCellState(neighbor.x, neighbor.y) !== CellState.EMPTY) continue;

                const newG = current.g + 1;
                const existingNode = openList.find(n => n.x === neighbor.x && n.y === neighbor.y);

                if (!existingNode) {
                    neighbor.g = newG;
                    neighbor.h = this.heuristic(neighbor.x, neighbor.y, endX, endY);
                    neighbor.f = neighbor.g + neighbor.h;
                    neighbor.parent = current;
                    openList.push(neighbor);
                } else if (newG < existingNode.g) {
                    existingNode.g = newG;
                    existingNode.f = existingNode.g + existingNode.h;
                    existingNode.parent = current;
                }
            }
        }

        return [];
    }

    private heuristic(x1: number, y1: number, x2: number, y2: number): number {
        return Math.abs(x1 - x2) + Math.abs(y1 - y2);
    }

    private getNeighbors(node: PathNode): PathNode[] {
        const neighbors: PathNode[] = [];
        const directions = [{ x: 0, y: 1 }, { x: 0, y: -1 }, { x: -1, y: 0 }, { x: 1, y: 0 }];

        for (const dir of directions) {
            const newX = node.x + dir.x;
            const newY = node.y + dir.y;
            if (newX >= 0 && newX < this.gridManager.gridWidth &&
                newY >= 0 && newY < this.gridManager.gridHeight) {
                neighbors.push({ x: newX, y: newY, g: 0, h: 0, f: 0, parent: null });
            }
        }
        return neighbors;
    }

    private buildPath(endNode: PathNode): Vec2[] {
        const path: Vec2[] = [];
        let current: PathNode | null = endNode;
        while (current) {
            path.unshift(new Vec2(current.x, current.y));
            current = current.parent;
        }
        return path;
    }
}
