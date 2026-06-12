<script setup lang="ts">
import LucideSettings from "@components/LucideSettings.vue";
import LucideX from "@components/LucideX.vue";

import {type ModeAPI, useMode} from "@utils/mode.ts";

const mode: ModeAPI = useMode();

function onSettingsBtn(): void {
    mode.editMode.value = !mode.editMode.value;
    
    // TODO save layout
}
</script>

<template>
    <button class="btn btn-ghost btn-square w-full h-full" @click.stop="onSettingsBtn" @pointerdown.stop>
        <LucideX v-if="mode.editMode.value" class="size-6" />
        <LucideSettings v-else class="size-6"/>
    </button>
</template>
