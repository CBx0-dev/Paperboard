<script setup lang="ts">
import {computed, onMounted, onUnmounted, ref} from "vue";

import WidgetContainer from "@components/WidgetContainer.vue";

import {CELL_SIZE} from "@utils/consts.ts";
import {instantiated, type WidgetInstance} from "@utils/widgets.ts";

import SettingsWidget from "@widgets/settings";

const props = defineProps<{
    editMode: boolean;
}>();

const rows = ref(0);
const cols = ref(0);

const widgets = ref<WidgetInstance[]>([]);

const classes = computed(() => {
    const classes: string[] = [];

    if (props.editMode) {
        classes.push("edit-background");
    }

    return classes;
});

widgets.value.push(instantiated(SettingsWidget).create(1, 1));

onMounted(() => {
    calculateGrid();

    window.addEventListener("resize", calculateGrid);
});

onUnmounted(() => {
    window.removeEventListener("resize", calculateGrid);
});

function calculateGrid(): void {
    const width: number = window.innerWidth;
    const height: number = window.innerHeight;

    const c: number = Math.floor(width / CELL_SIZE);
    const r: number = Math.floor(height / CELL_SIZE);

    cols.value = c;
    rows.value = r;
}

function collides(id: string, x: number, y: number, width: number, height: number): boolean {
    if (x < 1 || y < 1) {
        return true;
    }
    if (x + width - 1 > cols.value) {
        return true;
    }
    if (y + height - 1 > rows.value) {
        return true;
    }

    for (const widget of widgets.value) {
        if (widget.id == id) {
            continue;
        }

        if (x + width > widget.x &&
            x < widget.x + widget.width &&
            y + height > widget.y &&
            y < widget.y + widget.height) {
            return true;
        }
    }

    return false;
}

</script>

<template>
    <div class="mx-auto grid grid-cols-[repeat(var(--cols),var(--cell-size))] grid-rows-[repeat(var(--rows),var(--cell-size))] bg-base-200 transition-transform border border-transparent"
         :class="classes"
         :style="`--cell-size:${CELL_SIZE}px;--cols:${cols};--rows:${rows};`">
        <WidgetContainer v-for="widget of widgets"
                         :key="widget.id"
                         :id="widget.id"
                         v-model:x="widget.x"
                         v-model:y="widget.y"
                         v-model:width="widget.width"
                         v-model:height="widget.height"
                         :min-width="widget.minWidth"
                         :min-height="widget.minHeight"
                         :max-width="widget.maxWidth"
                         :max-height="widget.maxHeight"
                         :resizable="widget.resizable"
                         :deletable="widget.deletable"
                         :edit-mode="props.editMode"
                         :collides="collides">
            <component :is="widget.component" />
        </WidgetContainer>
    </div>
</template>

<style scoped>
@reference "@style";

.edit-background {
    @apply border-base-300 scale-95 duration-100;

    background-image: repeating-linear-gradient(to right, var(--color-base-300) 0px, var(--color-base-300) 1px, transparent 1px, transparent var(--cell-size)),
    repeating-linear-gradient(to bottom, var(--color-base-300) 0px, var(--color-base-300) 1px, transparent 1px, transparent var(--cell-size));
    background-size: var(--cell-size) var(--cell-size);
    background-repeat: repeat;
}

</style>