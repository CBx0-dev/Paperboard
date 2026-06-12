import {type ComponentInternalInstance, computed, getCurrentInstance, type WritableComputedRef} from "vue";

export function useVModel<
    Props extends Record<string, unknown>,
    PropsKeys extends keyof Props,
    PropsType extends Props[PropsKeys]
>(props: Props, key: PropsKeys): WritableComputedRef<PropsType, PropsType> {
    const instance: ComponentInternalInstance | null = getCurrentInstance();
    if (!instance) {
        throw "Cannot find current instance. Make sure to call this in setup";
    }

    return computed({
        get: () => props[key] as PropsType,
        set: v => {
            instance.emit(`update:${String(key)}`, v);
        }
    });
}