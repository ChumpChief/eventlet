// SPDX-License-Identifier: Unlicense

import type {
    EmitControl,
    Emitter,
    UntypedListener,
} from "../index.js";

/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-empty-function, @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unnecessary-type-annotations, @typescript-eslint/strict-void-return, no-useless-assignment */

declare let untyped: UntypedListener;
untyped = () => {};
untyped = (_foo: string) => {};
// Non-void functions are assignable to void functions, so this is allowed
untyped = (_bar: number) => 3;
// @ts-expect-error
untyped = 3;
// @ts-expect-error
untyped = undefined;
// @ts-expect-error
untyped = null;

untyped();
untyped("hello");

declare let emitter: Emitter;
emitter = { add: () => {}, remove: () => {} };
// @ts-expect-error
emitter = { add: (_listener: string) => {}, remove: () => {} };
// @ts-expect-error
emitter = { add: () => {}, remove: (_listener: string) => {} };
// An emitter that satisfies Emitter<(foo: string) => void> will also satisfy Emitter<() => void>
// Listeners registered expecting Emitter<() => void> will just be ignoring the foo string.
emitter = { add: (_listener: (foo: string) => void) => {}, remove: () => {} };
emitter = { add: () => {}, remove: (_listener: (foo: string) => void) => {} };
// Listener should return void (this is returning an object {})
// @ts-expect-error
emitter = { add: (_listener: () => {}) => {}, remove: () => {} };
// @ts-expect-error
emitter = { add: () => {}, remove: (_listener: () => {}) => {} };
// @ts-expect-error
emitter = { add: () => {} };
// @ts-expect-error
emitter = { remove: () => {} };

emitter.add(() => {});
emitter.remove(() => {});
// @ts-expect-error
emitter.add((_foo: string) => {});
// @ts-expect-error
emitter.remove((_foo: string) => {});
// Note that we can register listeners that don't absolutely require the argument be passed.
// The EmitControl is more strict about disallowing unexpected emit parameters to avoid a mismatch.
emitter.add((_foo?: string) => {});
emitter.remove((_foo?: string) => {});
// Non-void functions are assignable to void functions, so this is allowed
emitter.add(() => 3);
emitter.remove(() => "hi");

type TestListenerType = (foo: string, bar: number) => void;
declare let emitter2: Emitter<TestListenerType>;
// Ignoring the added/removed listener wouldn't be a good implementation, but it's not type-broken
emitter2 = { add: () => {}, remove: () => {} };
// @ts-expect-error
emitter2 = { add: (_listener: string) => {}, remove: () => {} };
// @ts-expect-error
emitter2 = { add: () => {}, remove: (_listener: string) => {} };
emitter2 = {
    add: (_listener: (foo: string, bar: number) => void) => {},
    remove: (_listener: (foo: string, bar: number) => void) => {},
};
// Listeners registered against the Emitter<TestListenerType> expect bar to be defined.
// The usage below implies the emitter won't be passing a defined bar when the listener is called.
// @ts-expect-error
emitter2 = { add: (_listener: (foo: string) => void) => {}, remove: () => {} };
// @ts-expect-error
emitter2 = { add: () => {}, remove: (_listener: (foo: string) => void) => {} };
// This Emitter would provide an extra parameter that users of the Emitter<TestListenerType> will
// just be ignoring (since they can only register listeners with foo and bar parameters)
emitter2 = {
    add: (_listener: (foo: string, bar: number, woz: boolean) => void) => {},
    remove: (_listener: (foo: string, bar: number, woz: boolean) => void) => {},
};
// Optional implies sometimes we wouldn't provide bar, but the users of Emitter<TestListenerType>
// would be surprised by that.
emitter2 = {
    // @ts-expect-error
    add: (_listener: (foo: string, bar?: number) => void) => {},
    // @ts-expect-error
    remove: (_listener: (foo: string, bar?: number) => void) => {},
};

emitter2.add(() => {});
emitter2.add((_foo: string) => {});
emitter2.add((_foo: string, _bar: number) => {});
// @ts-expect-error
emitter2.add((_foo: string, _bar: number, _woz: boolean) => {});
// @ts-expect-error
emitter2.add((_foo: number, _bar: number) => {});
// @ts-expect-error
emitter2.add((_foo: string, _bar: string) => {});
emitter2.remove(() => {});
emitter2.remove((_foo: string) => {});
emitter2.remove((_foo: string, _bar: number) => {});
// @ts-expect-error
emitter2.remove((_foo: string, _bar: number, _woz: boolean) => {});
// @ts-expect-error
emitter2.remove((_foo: number, _bar: number) => {});
// @ts-expect-error
emitter2.remove((_foo: string, _bar: string) => {});

declare let emitControl: EmitControl;
emitControl = { emit: () => {} };
// The EmitControl wouldn't pass the expected foo here, so it's not allowed
// @ts-expect-error
emitControl = { emit: (_foo: string) => {} };

emitControl.emit();
// Remember above that the user might have registered something like (foo?: number) => {}, so
// we need to disallow any unexpected emit parameters.
// @ts-expect-error
emitControl.emit("hi");

declare let emitControl2: EmitControl<TestListenerType>;
// Again, an EmitControl that ignores passed emit params wouldn't be a good implementation, but
// it's not type-broken
emitControl2 = { emit: () => {} };
emitControl2 = { emit: (_foo: string) => {} };
emitControl2 = { emit: (_foo: string, _bar: number) => {} };
// @ts-expect-error
emitControl2 = { emit: (_foo: number, _bar: number) => {} };
// Users of EmitControl<TestListenerType> wouldn't pass woz, so this would break
// @ts-expect-error
emitControl2 = { emit: (_foo: string, _bar: number, _woz: boolean) => {} };

emitControl2.emit("hi", 3);
// @ts-expect-error
emitControl2.emit("hi", "bye");
// @ts-expect-error
emitControl2.emit();
// Again don't emit anything unexpected in case the listener has optional parameters
// @ts-expect-error
emitControl2.emit("hi", 3, true);
