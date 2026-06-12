import type {Component} from "vue";

export type Widget = {
    name: string;
    component: Component;
    minWidth: number;
    minHeight: number;
    maxWidth?: number;
    maxHeight?: number;
    resizable: boolean;
    deletable: boolean;
}

export type WidgetInstance = Widget & {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
}

export type WidgetOptions = {
    name: string;
    component: Component;
    minWidth?: number;
    minHeight?: number;
    maxWidth?: number;
    maxHeight?: number;
    resizable?: boolean;
    deletable?: boolean;
}

export function defineWidget(cb: () => WidgetOptions): Widget;

export function defineWidget(options: WidgetOptions): Widget

export function defineWidget(arg0: WidgetOptions | (() => WidgetOptions)): Widget {
    let options: WidgetOptions = typeof arg0 == "function" ? arg0() : arg0;

    return {
        name: options.name,
        component: options.component,
        minWidth: options.minWidth ?? 1,
        minHeight: options.minHeight ?? 1,
        maxWidth: options.maxWidth,
        maxHeight: options.maxHeight,
        deletable: options.deletable ?? true,
        resizable: options.resizable ?? true
    }
}


export interface WidgetInstantiator {
    create(x: number, y: number): WidgetInstance;

    load(id: string, x: number, y: number, width: number, height: number): WidgetInstance
}

export function instantiated(widget: Widget): WidgetInstantiator {
    return {
        create(x: number, y: number): WidgetInstance {
            return {
                ...widget,
                id: crypto.randomUUID(),
                x,
                y,
                width: widget.minWidth,
                height: widget.minHeight
            }
        },
        load(id: string, x: number, y: number, width: number, height: number): WidgetInstance {
            return {
                ...widget,
                id,
                x,
                y,
                width,
                height
            }
        }
    }
}