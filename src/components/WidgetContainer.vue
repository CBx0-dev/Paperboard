<script setup lang="ts">
import {computed, ref} from "vue";

import LucideX from "@components/LucideX.vue";

import {useVModel} from "@utils/model.ts";
import {CELL_SIZE} from "@utils/consts.ts";

type ResizeDirection = "n" | "s" | "e" | "w" | "nw" | "ne" | "sw" | "se";

const props = defineProps<{
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    minWidth: number;
    minHeight: number;
    maxWidth?: number;
    maxHeight?: number;
    resizable: boolean;
    deletable: boolean;
    editMode: boolean;
    collides: (id: string, x: number, y: number, width: number, height: number) => boolean;
}>();

defineEmits<{
    "update:x": [number];
    "update:y": [number];
    "update:width": [number];
    "update:height": [number];
}>();

const x = useVModel(props, "x");
const y = useVModel(props, "y");
const width = useVModel(props, "width");
const height = useVModel(props, "height");

let isDragging = ref(false);
let isResizing = ref(false);

const styles = computed(() => {
    return {
        gridColumn: `${x.value} / span ${width.value}`,
        gridRow: `${y.value} / span ${height.value}`
    };
});

const outerClasses = computed(() => {
    const classes: string[] = [];

    if (props.editMode) {
        classes.push("relative", "cursor-move");

        if (props.resizable) {
            classes.push(
                "grid",
                "grid-cols-[min-content_auto_min-content]",
                "grid-rows-[min-content_auto_min-content]"
            );
        }
    }

    if (isDragging.value) {
        classes.push("border border-primary")
    }

    return classes;
});

const innerClasses = computed(() => {
    const classes: string[] = [];

    if (props.editMode) {
        classes.push("bg-base-100");
    }
    
    if (!props.editMode || !props.resizable) {
        classes.push("p-3")
    }
    
    return classes;
});

function onDeleteBtn(): void {

}

function onDragPointerDown(e: PointerEvent): void {
    if (!props.editMode) {
        return;
    }

    e.preventDefault();

    isDragging.value = true;

    const startX: number = e.clientX;
    const startY: number = e.clientY;
    const originX: number = x.value;
    const originY: number = y.value;

    function onMove(e: PointerEvent): void {
        const newX: number = Math.max(1, originX + Math.round((e.clientX - startX) / CELL_SIZE));
        const newY: number = Math.max(1, originY + Math.round((e.clientY - startY) / CELL_SIZE));

        if (!props.collides(props.id, newX, y.value, width.value, height.value)) {
            x.value = newX;
        }
        if (!props.collides(props.id, x.value, newY, width.value, height.value)) {
            y.value = newY;
        }
    }

    function onUp(): void {
        isDragging.value = false;

        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
}

function onResizePointerDown(e: PointerEvent, direction: ResizeDirection): void {
    if (!props.editMode) {
        return;
    }

    e.preventDefault();
    e.stopPropagation();

    isResizing.value = true;

    const startX: number = e.clientX;
    const startY: number = e.clientY;
    const originX: number = x.value;
    const originY: number = y.value;
    const originW: number = width.value;
    const originH: number = height.value;

    function onMove(e: PointerEvent): void {
        const dx: number = Math.round((e.clientX - startX) / CELL_SIZE);
        const dy: number = Math.round((e.clientY - startY) / CELL_SIZE);

        let newX: number = originX;
        let newY: number = originY;
        let newW: number = originW;
        let newH: number = originH;

        if (direction.includes("e")) {
            newW = Math.max(props.minWidth, originW + dx);

            if (props.maxWidth) {
                newW = Math.min(newW, props.maxWidth);
            }
        }

        if (direction.includes("s")) {
            newH = Math.max(props.minHeight, originH + dy);

            if (props.maxHeight) {
                newH = Math.min(newH, props.maxHeight);
            }
        }

        if (direction.includes("w")) {
            newW = Math.max(props.minWidth, originW - dx);
            newX = originX + (originW - newW);

            if (props.maxWidth) {
                newW = Math.min(newW, props.maxWidth);
            }
        }

        if (direction.includes("n")) {
            newH = Math.max(props.minHeight, originH - dy);
            newY = originY + (originH - newH);

            if (props.maxHeight) {
                newH = Math.min(newH, props.maxHeight);
            }
        }

        if (props.collides(props.id, newX, newY, newW, newH)) {
            return;
        }

        x.value = newX;
        y.value = newY;
        width.value = newW;
        height.value = newH;
    }

    function onUp(): void {
        isResizing.value = false;

        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
}

</script>

<template>
    <div :style="styles" class="p-2.5" :class="outerClasses">
        <template v-if="props.editMode && props.resizable">
            <div class="handle edge cursor-nw-resize" @pointerdown.stop="onResizePointerDown($event, 'nw')"/>
            <div class="handle horizontal cursor-n-resize" @pointerdown.stop="onResizePointerDown($event, 'n')"/>
            <div class="handle edge cursor-ne-resize" @pointerdown.stop="onResizePointerDown($event, 'ne')"/>
            <div class="handle vertical cursor-w-resize" @pointerdown.stop="onResizePointerDown($event, 'w')"/>
        </template>
        <div class="w-full h-full" :class="innerClasses" :draggable="props.editMode" @pointerdown="onDragPointerDown">
            <slot />
        </div>
        <div v-if="props.editMode && props.deletable" class="absolute top-0 right-0">
            <button class="btn btn-error btn-square btn-sm rounded-full" @click="onDeleteBtn">
                <LucideX/>
            </button>
        </div>
        <template v-if="props.editMode && props.resizable">
            <div class="handle vertical cursor-e-resize" @pointerdown.stop="onResizePointerDown($event, 'e')"/>
            <div class="handle edge cursor-sw-resize" @pointerdown.stop="onResizePointerDown($event, 'sw')"/>
            <div class="handle horizontal cursor-s-resize" @pointerdown.stop="onResizePointerDown($event, 's')"/>
            <div class="handle edge cursor-se-resize" @pointerdown.stop="onResizePointerDown($event, 'se')"/>
        </template>
    </div>
</template>

<style scoped>
@reference "@style";

.handle {
    @apply bg-base-100
}

.handle.horizontal {
    @apply w-full h-3
}

.handle.vertical {
    @apply w-3 h-full
}

.handle.edge {
    @apply w-3 h-3
}


</style>