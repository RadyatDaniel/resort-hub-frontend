"use client";

import { useState } from "react";
import { Coffee, UtensilsCrossed, Clock, ChevronRight, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  orderNumber: string;
  roomNumber: string;
  items: string[];
  type: "food" | "drink";
  status: "todo" | "in-progress" | "completed";
  priority: "normal" | "rush";
  timestamp: Date;
  notes?: string;
}

interface OrderQueueProps {
  orders?: Order[];
  onStatusChange?: (orderId: string, newStatus: Order["status"]) => void;
}

const defaultOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-001",
    roomNumber: "302",
    items: ["Club Sandwich", "Fresh Juice"],
    type: "food",
    status: "todo",
    priority: "rush",
    timestamp: new Date(Date.now() - 5 * 60000),
  },
  {
    id: "2",
    orderNumber: "ORD-002",
    roomNumber: "415",
    items: ["Caesar Salad", "Sparkling Water"],
    type: "food",
    status: "todo",
    priority: "normal",
    timestamp: new Date(Date.now() - 12 * 60000),
  },
  {
    id: "3",
    orderNumber: "ORD-003",
    roomNumber: "208",
    items: ["Cappuccino", "Croissant"],
    type: "drink",
    status: "in-progress",
    priority: "normal",
    timestamp: new Date(Date.now() - 8 * 60000),
    notes: "Extra hot, no sugar",
  },
  {
    id: "4",
    orderNumber: "ORD-004",
    roomNumber: "510",
    items: ["Grilled Fish", "Garden Salad", "Lemonade"],
    type: "food",
    status: "in-progress",
    priority: "rush",
    timestamp: new Date(Date.now() - 15 * 60000),
  },
  {
    id: "5",
    orderNumber: "ORD-005",
    roomNumber: "102",
    items: ["Espresso", "Tiramisu"],
    type: "drink",
    status: "completed",
    priority: "normal",
    timestamp: new Date(Date.now() - 25 * 60000),
  },
];

const statusColumns = {
  todo: { label: "To Do", color: "bg-savanna-gold/20 text-savanna-gold" },
  "in-progress": { label: "In Progress", color: "bg-primary/20 text-primary" },
  completed: { label: "Completed", color: "bg-green-500/20 text-green-600" },
};

export function OrderQueue({ orders = defaultOrders, onStatusChange }: OrderQueueProps) {
  const [localOrders, setLocalOrders] = useState(orders);

  const getTimeElapsed = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    return `${minutes}m`;
  };

  const moveOrder = (orderId: string, newStatus: Order["status"]) => {
    setLocalOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    onStatusChange?.(orderId, newStatus);
  };

  const getNextStatus = (current: Order["status"]): Order["status"] | null => {
    if (current === "todo") return "in-progress";
    if (current === "in-progress") return "completed";
    return null;
  };

  const todoOrders = localOrders.filter((o) => o.status === "todo");
  const inProgressOrders = localOrders.filter((o) => o.status === "in-progress");
  const completedOrders = localOrders.filter((o) => o.status === "completed");

  const renderOrderCard = (order: Order) => {
    const nextStatus = getNextStatus(order.status);
    const Icon = order.type === "food" ? UtensilsCrossed : Coffee;

    return (
      <div
        key={order.id}
        className={cn(
          "glass rounded-xl p-3 transition-all hover:shadow-md",
          order.priority === "rush" && order.status !== "completed" && "ring-2 ring-destructive/50"
        )}
      >
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center gap-1">
            <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
            <div
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                order.type === "food" ? "bg-savanna-gold/20" : "bg-primary/20"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4",
                  order.type === "food" ? "text-savanna-gold" : "text-primary"
                )}
              />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-foreground text-sm">{order.orderNumber}</span>
              <span className="text-xs text-muted-foreground">Room {order.roomNumber}</span>
              {order.priority === "rush" && order.status !== "completed" && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-destructive/20 text-destructive uppercase">
                  Rush
                </span>
              )}
            </div>

            <div className="space-y-0.5 mb-2">
              {order.items.map((item, idx) => (
                <p key={idx} className="text-sm text-foreground">
                  {item}
                </p>
              ))}
            </div>

            {order.notes && (
              <p className="text-xs text-muted-foreground italic mb-2">
                Note: {order.notes}
              </p>
            )}

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>{getTimeElapsed(order.timestamp)} ago</span>
            </div>
          </div>

          {nextStatus && (
            <button
              onClick={() => moveOrder(order.id, nextStatus)}
              className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-primary" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-savanna-gold/20 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-savanna-gold" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Order Queue</h3>
              <p className="text-xs text-muted-foreground">
                {todoOrders.length + inProgressOrders.length} active orders
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* To Do Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={cn(
                  "px-2 py-1 rounded-full text-xs font-semibold",
                  statusColumns.todo.color
                )}
              >
                {statusColumns.todo.label}
              </span>
              <span className="text-xs text-muted-foreground">({todoOrders.length})</span>
            </div>
            <div className="space-y-3 min-h-[100px]">
              {/* {% for order in todo_orders %} */}
              {todoOrders.map(renderOrderCard)}
              {/* {% endfor %} */}
              {todoOrders.length === 0 && (
                <div className="text-center py-6 text-muted-foreground text-sm">
                  No pending orders
                </div>
              )}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={cn(
                  "px-2 py-1 rounded-full text-xs font-semibold",
                  statusColumns["in-progress"].color
                )}
              >
                {statusColumns["in-progress"].label}
              </span>
              <span className="text-xs text-muted-foreground">({inProgressOrders.length})</span>
            </div>
            <div className="space-y-3 min-h-[100px]">
              {/* {% for order in in_progress_orders %} */}
              {inProgressOrders.map(renderOrderCard)}
              {/* {% endfor %} */}
              {inProgressOrders.length === 0 && (
                <div className="text-center py-6 text-muted-foreground text-sm">
                  No orders in progress
                </div>
              )}
            </div>
          </div>

          {/* Completed Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={cn(
                  "px-2 py-1 rounded-full text-xs font-semibold",
                  statusColumns.completed.color
                )}
              >
                {statusColumns.completed.label}
              </span>
              <span className="text-xs text-muted-foreground">({completedOrders.length})</span>
            </div>
            <div className="space-y-3 min-h-[100px] opacity-70">
              {/* {% for order in completed_orders %} */}
              {completedOrders.map(renderOrderCard)}
              {/* {% endfor %} */}
              {completedOrders.length === 0 && (
                <div className="text-center py-6 text-muted-foreground text-sm">
                  No completed orders
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
