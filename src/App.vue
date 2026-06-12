<script setup lang="ts">
import Grid from "@components/Grid.vue";
import {useMode} from "@utils/mode.ts";

const mode = useMode();

</script>

<template>
    <Grid :edit-mode="mode.editMode.value" />    
</template>
