import {defineWidget} from "@utils/widgets.ts";

import Settings from "./Settings.vue";

export default defineWidget({
    name: "core:settings-button",
    component: Settings,
    deletable: false,
    resizable: false
});