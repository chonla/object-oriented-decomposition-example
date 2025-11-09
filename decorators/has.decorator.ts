import { Ctor } from "../interfaces/ctor";

export function Has<M extends (b: any) => any>(mixin: M) {
    return function <T extends Ctor>(value: T, _ctx: ClassDecoratorContext<T>) {
        return mixin(value);
    };
}
