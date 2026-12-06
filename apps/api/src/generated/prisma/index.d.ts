
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model Inspeccion
 * 
 */
export type Inspeccion = $Result.DefaultSelection<Prisma.$InspeccionPayload>
/**
 * Model Asignacion
 * 
 */
export type Asignacion = $Result.DefaultSelection<Prisma.$AsignacionPayload>
/**
 * Model Registro
 * 
 */
export type Registro = $Result.DefaultSelection<Prisma.$RegistroPayload>
/**
 * Model Fotografia
 * 
 */
export type Fotografia = $Result.DefaultSelection<Prisma.$FotografiaPayload>
/**
 * Model Dispositivo
 * 
 */
export type Dispositivo = $Result.DefaultSelection<Prisma.$DispositivoPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const RolUsuario: {
  ADMIN: 'ADMIN',
  INSPECTOR: 'INSPECTOR'
};

export type RolUsuario = (typeof RolUsuario)[keyof typeof RolUsuario]


export const EstadoInspeccion: {
  PENDIENTE: 'PENDIENTE',
  EN_PROGRESO: 'EN_PROGRESO',
  COMPLETADA: 'COMPLETADA',
  CANCELADA: 'CANCELADA'
};

export type EstadoInspeccion = (typeof EstadoInspeccion)[keyof typeof EstadoInspeccion]


export const EstadoAsignacion: {
  ASIGNADA: 'ASIGNADA',
  EN_PROGRESO: 'EN_PROGRESO',
  COMPLETADA: 'COMPLETADA',
  CANCELADA: 'CANCELADA'
};

export type EstadoAsignacion = (typeof EstadoAsignacion)[keyof typeof EstadoAsignacion]


export const ResultadoInspeccion: {
  APROBADO: 'APROBADO',
  OBSERVADO: 'OBSERVADO',
  RECHAZADO: 'RECHAZADO'
};

export type ResultadoInspeccion = (typeof ResultadoInspeccion)[keyof typeof ResultadoInspeccion]

}

export type RolUsuario = $Enums.RolUsuario

export const RolUsuario: typeof $Enums.RolUsuario

export type EstadoInspeccion = $Enums.EstadoInspeccion

export const EstadoInspeccion: typeof $Enums.EstadoInspeccion

export type EstadoAsignacion = $Enums.EstadoAsignacion

export const EstadoAsignacion: typeof $Enums.EstadoAsignacion

export type ResultadoInspeccion = $Enums.ResultadoInspeccion

export const ResultadoInspeccion: typeof $Enums.ResultadoInspeccion

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Usuarios
 * const usuarios = await prisma.usuario.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Usuarios
   * const usuarios = await prisma.usuario.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inspeccion`: Exposes CRUD operations for the **Inspeccion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Inspeccions
    * const inspeccions = await prisma.inspeccion.findMany()
    * ```
    */
  get inspeccion(): Prisma.InspeccionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.asignacion`: Exposes CRUD operations for the **Asignacion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Asignacions
    * const asignacions = await prisma.asignacion.findMany()
    * ```
    */
  get asignacion(): Prisma.AsignacionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.registro`: Exposes CRUD operations for the **Registro** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Registros
    * const registros = await prisma.registro.findMany()
    * ```
    */
  get registro(): Prisma.RegistroDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fotografia`: Exposes CRUD operations for the **Fotografia** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fotografias
    * const fotografias = await prisma.fotografia.findMany()
    * ```
    */
  get fotografia(): Prisma.FotografiaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dispositivo`: Exposes CRUD operations for the **Dispositivo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Dispositivos
    * const dispositivos = await prisma.dispositivo.findMany()
    * ```
    */
  get dispositivo(): Prisma.DispositivoDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Usuario: 'Usuario',
    Inspeccion: 'Inspeccion',
    Asignacion: 'Asignacion',
    Registro: 'Registro',
    Fotografia: 'Fotografia',
    Dispositivo: 'Dispositivo'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "usuario" | "inspeccion" | "asignacion" | "registro" | "fotografia" | "dispositivo"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      Inspeccion: {
        payload: Prisma.$InspeccionPayload<ExtArgs>
        fields: Prisma.InspeccionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InspeccionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InspeccionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          findFirst: {
            args: Prisma.InspeccionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InspeccionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          findMany: {
            args: Prisma.InspeccionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>[]
          }
          create: {
            args: Prisma.InspeccionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          createMany: {
            args: Prisma.InspeccionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InspeccionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>[]
          }
          delete: {
            args: Prisma.InspeccionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          update: {
            args: Prisma.InspeccionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          deleteMany: {
            args: Prisma.InspeccionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InspeccionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InspeccionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>[]
          }
          upsert: {
            args: Prisma.InspeccionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          aggregate: {
            args: Prisma.InspeccionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInspeccion>
          }
          groupBy: {
            args: Prisma.InspeccionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InspeccionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InspeccionCountArgs<ExtArgs>
            result: $Utils.Optional<InspeccionCountAggregateOutputType> | number
          }
        }
      }
      Asignacion: {
        payload: Prisma.$AsignacionPayload<ExtArgs>
        fields: Prisma.AsignacionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AsignacionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AsignacionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>
          }
          findFirst: {
            args: Prisma.AsignacionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AsignacionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>
          }
          findMany: {
            args: Prisma.AsignacionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>[]
          }
          create: {
            args: Prisma.AsignacionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>
          }
          createMany: {
            args: Prisma.AsignacionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AsignacionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>[]
          }
          delete: {
            args: Prisma.AsignacionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>
          }
          update: {
            args: Prisma.AsignacionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>
          }
          deleteMany: {
            args: Prisma.AsignacionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AsignacionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AsignacionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>[]
          }
          upsert: {
            args: Prisma.AsignacionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AsignacionPayload>
          }
          aggregate: {
            args: Prisma.AsignacionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAsignacion>
          }
          groupBy: {
            args: Prisma.AsignacionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AsignacionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AsignacionCountArgs<ExtArgs>
            result: $Utils.Optional<AsignacionCountAggregateOutputType> | number
          }
        }
      }
      Registro: {
        payload: Prisma.$RegistroPayload<ExtArgs>
        fields: Prisma.RegistroFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RegistroFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RegistroFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>
          }
          findFirst: {
            args: Prisma.RegistroFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RegistroFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>
          }
          findMany: {
            args: Prisma.RegistroFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>[]
          }
          create: {
            args: Prisma.RegistroCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>
          }
          createMany: {
            args: Prisma.RegistroCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RegistroCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>[]
          }
          delete: {
            args: Prisma.RegistroDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>
          }
          update: {
            args: Prisma.RegistroUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>
          }
          deleteMany: {
            args: Prisma.RegistroDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RegistroUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RegistroUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>[]
          }
          upsert: {
            args: Prisma.RegistroUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegistroPayload>
          }
          aggregate: {
            args: Prisma.RegistroAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRegistro>
          }
          groupBy: {
            args: Prisma.RegistroGroupByArgs<ExtArgs>
            result: $Utils.Optional<RegistroGroupByOutputType>[]
          }
          count: {
            args: Prisma.RegistroCountArgs<ExtArgs>
            result: $Utils.Optional<RegistroCountAggregateOutputType> | number
          }
        }
      }
      Fotografia: {
        payload: Prisma.$FotografiaPayload<ExtArgs>
        fields: Prisma.FotografiaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FotografiaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FotografiaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>
          }
          findFirst: {
            args: Prisma.FotografiaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FotografiaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>
          }
          findMany: {
            args: Prisma.FotografiaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>[]
          }
          create: {
            args: Prisma.FotografiaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>
          }
          createMany: {
            args: Prisma.FotografiaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FotografiaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>[]
          }
          delete: {
            args: Prisma.FotografiaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>
          }
          update: {
            args: Prisma.FotografiaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>
          }
          deleteMany: {
            args: Prisma.FotografiaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FotografiaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FotografiaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>[]
          }
          upsert: {
            args: Prisma.FotografiaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FotografiaPayload>
          }
          aggregate: {
            args: Prisma.FotografiaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFotografia>
          }
          groupBy: {
            args: Prisma.FotografiaGroupByArgs<ExtArgs>
            result: $Utils.Optional<FotografiaGroupByOutputType>[]
          }
          count: {
            args: Prisma.FotografiaCountArgs<ExtArgs>
            result: $Utils.Optional<FotografiaCountAggregateOutputType> | number
          }
        }
      }
      Dispositivo: {
        payload: Prisma.$DispositivoPayload<ExtArgs>
        fields: Prisma.DispositivoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DispositivoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DispositivoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>
          }
          findFirst: {
            args: Prisma.DispositivoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DispositivoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>
          }
          findMany: {
            args: Prisma.DispositivoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>[]
          }
          create: {
            args: Prisma.DispositivoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>
          }
          createMany: {
            args: Prisma.DispositivoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DispositivoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>[]
          }
          delete: {
            args: Prisma.DispositivoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>
          }
          update: {
            args: Prisma.DispositivoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>
          }
          deleteMany: {
            args: Prisma.DispositivoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DispositivoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DispositivoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>[]
          }
          upsert: {
            args: Prisma.DispositivoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DispositivoPayload>
          }
          aggregate: {
            args: Prisma.DispositivoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDispositivo>
          }
          groupBy: {
            args: Prisma.DispositivoGroupByArgs<ExtArgs>
            result: $Utils.Optional<DispositivoGroupByOutputType>[]
          }
          count: {
            args: Prisma.DispositivoCountArgs<ExtArgs>
            result: $Utils.Optional<DispositivoCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    usuario?: UsuarioOmit
    inspeccion?: InspeccionOmit
    asignacion?: AsignacionOmit
    registro?: RegistroOmit
    fotografia?: FotografiaOmit
    dispositivo?: DispositivoOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    inspeccionesCreadas: number
    asignaciones: number
    dispositivos: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspeccionesCreadas?: boolean | UsuarioCountOutputTypeCountInspeccionesCreadasArgs
    asignaciones?: boolean | UsuarioCountOutputTypeCountAsignacionesArgs
    dispositivos?: boolean | UsuarioCountOutputTypeCountDispositivosArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountInspeccionesCreadasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InspeccionWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountAsignacionesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AsignacionWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountDispositivosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DispositivoWhereInput
  }


  /**
   * Count Type InspeccionCountOutputType
   */

  export type InspeccionCountOutputType = {
    asignaciones: number
  }

  export type InspeccionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asignaciones?: boolean | InspeccionCountOutputTypeCountAsignacionesArgs
  }

  // Custom InputTypes
  /**
   * InspeccionCountOutputType without action
   */
  export type InspeccionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InspeccionCountOutputType
     */
    select?: InspeccionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InspeccionCountOutputType without action
   */
  export type InspeccionCountOutputTypeCountAsignacionesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AsignacionWhereInput
  }


  /**
   * Count Type AsignacionCountOutputType
   */

  export type AsignacionCountOutputType = {
    registros: number
  }

  export type AsignacionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registros?: boolean | AsignacionCountOutputTypeCountRegistrosArgs
  }

  // Custom InputTypes
  /**
   * AsignacionCountOutputType without action
   */
  export type AsignacionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AsignacionCountOutputType
     */
    select?: AsignacionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AsignacionCountOutputType without action
   */
  export type AsignacionCountOutputTypeCountRegistrosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistroWhereInput
  }


  /**
   * Count Type RegistroCountOutputType
   */

  export type RegistroCountOutputType = {
    fotografias: number
  }

  export type RegistroCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fotografias?: boolean | RegistroCountOutputTypeCountFotografiasArgs
  }

  // Custom InputTypes
  /**
   * RegistroCountOutputType without action
   */
  export type RegistroCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegistroCountOutputType
     */
    select?: RegistroCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RegistroCountOutputType without action
   */
  export type RegistroCountOutputTypeCountFotografiasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FotografiaWhereInput
  }


  /**
   * Count Type DispositivoCountOutputType
   */

  export type DispositivoCountOutputType = {
    registros: number
  }

  export type DispositivoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registros?: boolean | DispositivoCountOutputTypeCountRegistrosArgs
  }

  // Custom InputTypes
  /**
   * DispositivoCountOutputType without action
   */
  export type DispositivoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispositivoCountOutputType
     */
    select?: DispositivoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DispositivoCountOutputType without action
   */
  export type DispositivoCountOutputTypeCountRegistrosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistroWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: string | null
    nombre: string | null
    apellido: string | null
    correo: string | null
    password: string | null
    telefono: string | null
    rol: $Enums.RolUsuario | null
    activo: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: string | null
    nombre: string | null
    apellido: string | null
    correo: string | null
    password: string | null
    telefono: string | null
    rol: $Enums.RolUsuario | null
    activo: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    nombre: number
    apellido: number
    correo: number
    password: number
    telefono: number
    rol: number
    activo: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UsuarioMinAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    correo?: true
    password?: true
    telefono?: true
    rol?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    correo?: true
    password?: true
    telefono?: true
    rol?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    correo?: true
    password?: true
    telefono?: true
    rol?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono: string | null
    rol: $Enums.RolUsuario
    activo: boolean
    createdAt: Date
    updatedAt: Date
    _count: UsuarioCountAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    correo?: boolean
    password?: boolean
    telefono?: boolean
    rol?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inspeccionesCreadas?: boolean | Usuario$inspeccionesCreadasArgs<ExtArgs>
    asignaciones?: boolean | Usuario$asignacionesArgs<ExtArgs>
    dispositivos?: boolean | Usuario$dispositivosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    correo?: boolean
    password?: boolean
    telefono?: boolean
    rol?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    correo?: boolean
    password?: boolean
    telefono?: boolean
    rol?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectScalar = {
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    correo?: boolean
    password?: boolean
    telefono?: boolean
    rol?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UsuarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "apellido" | "correo" | "password" | "telefono" | "rol" | "activo" | "createdAt" | "updatedAt", ExtArgs["result"]["usuario"]>
  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspeccionesCreadas?: boolean | Usuario$inspeccionesCreadasArgs<ExtArgs>
    asignaciones?: boolean | Usuario$asignacionesArgs<ExtArgs>
    dispositivos?: boolean | Usuario$dispositivosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UsuarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UsuarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      inspeccionesCreadas: Prisma.$InspeccionPayload<ExtArgs>[]
      asignaciones: Prisma.$AsignacionPayload<ExtArgs>[]
      dispositivos: Prisma.$DispositivoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombre: string
      apellido: string
      correo: string
      password: string
      telefono: string | null
      rol: $Enums.RolUsuario
      activo: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Usuarios and returns the data saved in the database.
     * @param {UsuarioCreateManyAndReturnArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsuarioCreateManyAndReturnArgs>(args?: SelectSubset<T, UsuarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios and returns the data updated in the database.
     * @param {UsuarioUpdateManyAndReturnArgs} args - Arguments to update many Usuarios.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UsuarioUpdateManyAndReturnArgs>(args: SelectSubset<T, UsuarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inspeccionesCreadas<T extends Usuario$inspeccionesCreadasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$inspeccionesCreadasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    asignaciones<T extends Usuario$asignacionesArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$asignacionesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    dispositivos<T extends Usuario$dispositivosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$dispositivosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Usuario model
   */
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'String'>
    readonly nombre: FieldRef<"Usuario", 'String'>
    readonly apellido: FieldRef<"Usuario", 'String'>
    readonly correo: FieldRef<"Usuario", 'String'>
    readonly password: FieldRef<"Usuario", 'String'>
    readonly telefono: FieldRef<"Usuario", 'String'>
    readonly rol: FieldRef<"Usuario", 'RolUsuario'>
    readonly activo: FieldRef<"Usuario", 'Boolean'>
    readonly createdAt: FieldRef<"Usuario", 'DateTime'>
    readonly updatedAt: FieldRef<"Usuario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario createManyAndReturn
   */
  export type UsuarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario updateManyAndReturn
   */
  export type UsuarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to delete.
     */
    limit?: number
  }

  /**
   * Usuario.inspeccionesCreadas
   */
  export type Usuario$inspeccionesCreadasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    where?: InspeccionWhereInput
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    cursor?: InspeccionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Usuario.asignaciones
   */
  export type Usuario$asignacionesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    where?: AsignacionWhereInput
    orderBy?: AsignacionOrderByWithRelationInput | AsignacionOrderByWithRelationInput[]
    cursor?: AsignacionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AsignacionScalarFieldEnum | AsignacionScalarFieldEnum[]
  }

  /**
   * Usuario.dispositivos
   */
  export type Usuario$dispositivosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    where?: DispositivoWhereInput
    orderBy?: DispositivoOrderByWithRelationInput | DispositivoOrderByWithRelationInput[]
    cursor?: DispositivoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DispositivoScalarFieldEnum | DispositivoScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Inspeccion
   */

  export type AggregateInspeccion = {
    _count: InspeccionCountAggregateOutputType | null
    _min: InspeccionMinAggregateOutputType | null
    _max: InspeccionMaxAggregateOutputType | null
  }

  export type InspeccionMinAggregateOutputType = {
    id: string | null
    titulo: string | null
    descripcion: string | null
    ubicacion: string | null
    fechaProgramada: Date | null
    estado: $Enums.EstadoInspeccion | null
    creadorId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InspeccionMaxAggregateOutputType = {
    id: string | null
    titulo: string | null
    descripcion: string | null
    ubicacion: string | null
    fechaProgramada: Date | null
    estado: $Enums.EstadoInspeccion | null
    creadorId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InspeccionCountAggregateOutputType = {
    id: number
    titulo: number
    descripcion: number
    ubicacion: number
    fechaProgramada: number
    estado: number
    creadorId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InspeccionMinAggregateInputType = {
    id?: true
    titulo?: true
    descripcion?: true
    ubicacion?: true
    fechaProgramada?: true
    estado?: true
    creadorId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InspeccionMaxAggregateInputType = {
    id?: true
    titulo?: true
    descripcion?: true
    ubicacion?: true
    fechaProgramada?: true
    estado?: true
    creadorId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InspeccionCountAggregateInputType = {
    id?: true
    titulo?: true
    descripcion?: true
    ubicacion?: true
    fechaProgramada?: true
    estado?: true
    creadorId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InspeccionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inspeccion to aggregate.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Inspeccions
    **/
    _count?: true | InspeccionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InspeccionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InspeccionMaxAggregateInputType
  }

  export type GetInspeccionAggregateType<T extends InspeccionAggregateArgs> = {
        [P in keyof T & keyof AggregateInspeccion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInspeccion[P]>
      : GetScalarType<T[P], AggregateInspeccion[P]>
  }




  export type InspeccionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InspeccionWhereInput
    orderBy?: InspeccionOrderByWithAggregationInput | InspeccionOrderByWithAggregationInput[]
    by: InspeccionScalarFieldEnum[] | InspeccionScalarFieldEnum
    having?: InspeccionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InspeccionCountAggregateInputType | true
    _min?: InspeccionMinAggregateInputType
    _max?: InspeccionMaxAggregateInputType
  }

  export type InspeccionGroupByOutputType = {
    id: string
    titulo: string
    descripcion: string | null
    ubicacion: string
    fechaProgramada: Date | null
    estado: $Enums.EstadoInspeccion
    creadorId: string
    createdAt: Date
    updatedAt: Date
    _count: InspeccionCountAggregateOutputType | null
    _min: InspeccionMinAggregateOutputType | null
    _max: InspeccionMaxAggregateOutputType | null
  }

  type GetInspeccionGroupByPayload<T extends InspeccionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InspeccionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InspeccionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InspeccionGroupByOutputType[P]>
            : GetScalarType<T[P], InspeccionGroupByOutputType[P]>
        }
      >
    >


  export type InspeccionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    ubicacion?: boolean
    fechaProgramada?: boolean
    estado?: boolean
    creadorId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
    asignaciones?: boolean | Inspeccion$asignacionesArgs<ExtArgs>
    _count?: boolean | InspeccionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inspeccion"]>

  export type InspeccionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    ubicacion?: boolean
    fechaProgramada?: boolean
    estado?: boolean
    creadorId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inspeccion"]>

  export type InspeccionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    ubicacion?: boolean
    fechaProgramada?: boolean
    estado?: boolean
    creadorId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inspeccion"]>

  export type InspeccionSelectScalar = {
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    ubicacion?: boolean
    fechaProgramada?: boolean
    estado?: boolean
    creadorId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InspeccionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "titulo" | "descripcion" | "ubicacion" | "fechaProgramada" | "estado" | "creadorId" | "createdAt" | "updatedAt", ExtArgs["result"]["inspeccion"]>
  export type InspeccionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
    asignaciones?: boolean | Inspeccion$asignacionesArgs<ExtArgs>
    _count?: boolean | InspeccionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InspeccionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type InspeccionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $InspeccionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Inspeccion"
    objects: {
      creador: Prisma.$UsuarioPayload<ExtArgs>
      asignaciones: Prisma.$AsignacionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      titulo: string
      descripcion: string | null
      ubicacion: string
      fechaProgramada: Date | null
      estado: $Enums.EstadoInspeccion
      creadorId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["inspeccion"]>
    composites: {}
  }

  type InspeccionGetPayload<S extends boolean | null | undefined | InspeccionDefaultArgs> = $Result.GetResult<Prisma.$InspeccionPayload, S>

  type InspeccionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InspeccionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InspeccionCountAggregateInputType | true
    }

  export interface InspeccionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Inspeccion'], meta: { name: 'Inspeccion' } }
    /**
     * Find zero or one Inspeccion that matches the filter.
     * @param {InspeccionFindUniqueArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InspeccionFindUniqueArgs>(args: SelectSubset<T, InspeccionFindUniqueArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Inspeccion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InspeccionFindUniqueOrThrowArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InspeccionFindUniqueOrThrowArgs>(args: SelectSubset<T, InspeccionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inspeccion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionFindFirstArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InspeccionFindFirstArgs>(args?: SelectSubset<T, InspeccionFindFirstArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inspeccion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionFindFirstOrThrowArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InspeccionFindFirstOrThrowArgs>(args?: SelectSubset<T, InspeccionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Inspeccions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inspeccions
     * const inspeccions = await prisma.inspeccion.findMany()
     * 
     * // Get first 10 Inspeccions
     * const inspeccions = await prisma.inspeccion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inspeccionWithIdOnly = await prisma.inspeccion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InspeccionFindManyArgs>(args?: SelectSubset<T, InspeccionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Inspeccion.
     * @param {InspeccionCreateArgs} args - Arguments to create a Inspeccion.
     * @example
     * // Create one Inspeccion
     * const Inspeccion = await prisma.inspeccion.create({
     *   data: {
     *     // ... data to create a Inspeccion
     *   }
     * })
     * 
     */
    create<T extends InspeccionCreateArgs>(args: SelectSubset<T, InspeccionCreateArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Inspeccions.
     * @param {InspeccionCreateManyArgs} args - Arguments to create many Inspeccions.
     * @example
     * // Create many Inspeccions
     * const inspeccion = await prisma.inspeccion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InspeccionCreateManyArgs>(args?: SelectSubset<T, InspeccionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Inspeccions and returns the data saved in the database.
     * @param {InspeccionCreateManyAndReturnArgs} args - Arguments to create many Inspeccions.
     * @example
     * // Create many Inspeccions
     * const inspeccion = await prisma.inspeccion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Inspeccions and only return the `id`
     * const inspeccionWithIdOnly = await prisma.inspeccion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InspeccionCreateManyAndReturnArgs>(args?: SelectSubset<T, InspeccionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Inspeccion.
     * @param {InspeccionDeleteArgs} args - Arguments to delete one Inspeccion.
     * @example
     * // Delete one Inspeccion
     * const Inspeccion = await prisma.inspeccion.delete({
     *   where: {
     *     // ... filter to delete one Inspeccion
     *   }
     * })
     * 
     */
    delete<T extends InspeccionDeleteArgs>(args: SelectSubset<T, InspeccionDeleteArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Inspeccion.
     * @param {InspeccionUpdateArgs} args - Arguments to update one Inspeccion.
     * @example
     * // Update one Inspeccion
     * const inspeccion = await prisma.inspeccion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InspeccionUpdateArgs>(args: SelectSubset<T, InspeccionUpdateArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Inspeccions.
     * @param {InspeccionDeleteManyArgs} args - Arguments to filter Inspeccions to delete.
     * @example
     * // Delete a few Inspeccions
     * const { count } = await prisma.inspeccion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InspeccionDeleteManyArgs>(args?: SelectSubset<T, InspeccionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inspeccions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inspeccions
     * const inspeccion = await prisma.inspeccion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InspeccionUpdateManyArgs>(args: SelectSubset<T, InspeccionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inspeccions and returns the data updated in the database.
     * @param {InspeccionUpdateManyAndReturnArgs} args - Arguments to update many Inspeccions.
     * @example
     * // Update many Inspeccions
     * const inspeccion = await prisma.inspeccion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Inspeccions and only return the `id`
     * const inspeccionWithIdOnly = await prisma.inspeccion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InspeccionUpdateManyAndReturnArgs>(args: SelectSubset<T, InspeccionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Inspeccion.
     * @param {InspeccionUpsertArgs} args - Arguments to update or create a Inspeccion.
     * @example
     * // Update or create a Inspeccion
     * const inspeccion = await prisma.inspeccion.upsert({
     *   create: {
     *     // ... data to create a Inspeccion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inspeccion we want to update
     *   }
     * })
     */
    upsert<T extends InspeccionUpsertArgs>(args: SelectSubset<T, InspeccionUpsertArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Inspeccions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionCountArgs} args - Arguments to filter Inspeccions to count.
     * @example
     * // Count the number of Inspeccions
     * const count = await prisma.inspeccion.count({
     *   where: {
     *     // ... the filter for the Inspeccions we want to count
     *   }
     * })
    **/
    count<T extends InspeccionCountArgs>(
      args?: Subset<T, InspeccionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InspeccionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Inspeccion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InspeccionAggregateArgs>(args: Subset<T, InspeccionAggregateArgs>): Prisma.PrismaPromise<GetInspeccionAggregateType<T>>

    /**
     * Group by Inspeccion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InspeccionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InspeccionGroupByArgs['orderBy'] }
        : { orderBy?: InspeccionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InspeccionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInspeccionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Inspeccion model
   */
  readonly fields: InspeccionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Inspeccion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InspeccionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    creador<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    asignaciones<T extends Inspeccion$asignacionesArgs<ExtArgs> = {}>(args?: Subset<T, Inspeccion$asignacionesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Inspeccion model
   */
  interface InspeccionFieldRefs {
    readonly id: FieldRef<"Inspeccion", 'String'>
    readonly titulo: FieldRef<"Inspeccion", 'String'>
    readonly descripcion: FieldRef<"Inspeccion", 'String'>
    readonly ubicacion: FieldRef<"Inspeccion", 'String'>
    readonly fechaProgramada: FieldRef<"Inspeccion", 'DateTime'>
    readonly estado: FieldRef<"Inspeccion", 'EstadoInspeccion'>
    readonly creadorId: FieldRef<"Inspeccion", 'String'>
    readonly createdAt: FieldRef<"Inspeccion", 'DateTime'>
    readonly updatedAt: FieldRef<"Inspeccion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Inspeccion findUnique
   */
  export type InspeccionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion findUniqueOrThrow
   */
  export type InspeccionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion findFirst
   */
  export type InspeccionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inspeccions.
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inspeccions.
     */
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Inspeccion findFirstOrThrow
   */
  export type InspeccionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inspeccions.
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inspeccions.
     */
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Inspeccion findMany
   */
  export type InspeccionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccions to fetch.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Inspeccions.
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inspeccions.
     */
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Inspeccion create
   */
  export type InspeccionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * The data needed to create a Inspeccion.
     */
    data: XOR<InspeccionCreateInput, InspeccionUncheckedCreateInput>
  }

  /**
   * Inspeccion createMany
   */
  export type InspeccionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Inspeccions.
     */
    data: InspeccionCreateManyInput | InspeccionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inspeccion createManyAndReturn
   */
  export type InspeccionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * The data used to create many Inspeccions.
     */
    data: InspeccionCreateManyInput | InspeccionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inspeccion update
   */
  export type InspeccionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * The data needed to update a Inspeccion.
     */
    data: XOR<InspeccionUpdateInput, InspeccionUncheckedUpdateInput>
    /**
     * Choose, which Inspeccion to update.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion updateMany
   */
  export type InspeccionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Inspeccions.
     */
    data: XOR<InspeccionUpdateManyMutationInput, InspeccionUncheckedUpdateManyInput>
    /**
     * Filter which Inspeccions to update
     */
    where?: InspeccionWhereInput
    /**
     * Limit how many Inspeccions to update.
     */
    limit?: number
  }

  /**
   * Inspeccion updateManyAndReturn
   */
  export type InspeccionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * The data used to update Inspeccions.
     */
    data: XOR<InspeccionUpdateManyMutationInput, InspeccionUncheckedUpdateManyInput>
    /**
     * Filter which Inspeccions to update
     */
    where?: InspeccionWhereInput
    /**
     * Limit how many Inspeccions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inspeccion upsert
   */
  export type InspeccionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * The filter to search for the Inspeccion to update in case it exists.
     */
    where: InspeccionWhereUniqueInput
    /**
     * In case the Inspeccion found by the `where` argument doesn't exist, create a new Inspeccion with this data.
     */
    create: XOR<InspeccionCreateInput, InspeccionUncheckedCreateInput>
    /**
     * In case the Inspeccion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InspeccionUpdateInput, InspeccionUncheckedUpdateInput>
  }

  /**
   * Inspeccion delete
   */
  export type InspeccionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter which Inspeccion to delete.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion deleteMany
   */
  export type InspeccionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inspeccions to delete
     */
    where?: InspeccionWhereInput
    /**
     * Limit how many Inspeccions to delete.
     */
    limit?: number
  }

  /**
   * Inspeccion.asignaciones
   */
  export type Inspeccion$asignacionesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    where?: AsignacionWhereInput
    orderBy?: AsignacionOrderByWithRelationInput | AsignacionOrderByWithRelationInput[]
    cursor?: AsignacionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AsignacionScalarFieldEnum | AsignacionScalarFieldEnum[]
  }

  /**
   * Inspeccion without action
   */
  export type InspeccionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
  }


  /**
   * Model Asignacion
   */

  export type AggregateAsignacion = {
    _count: AsignacionCountAggregateOutputType | null
    _min: AsignacionMinAggregateOutputType | null
    _max: AsignacionMaxAggregateOutputType | null
  }

  export type AsignacionMinAggregateOutputType = {
    id: string | null
    estado: $Enums.EstadoAsignacion | null
    fechaAsignacion: Date | null
    usuarioId: string | null
    inspeccionId: string | null
  }

  export type AsignacionMaxAggregateOutputType = {
    id: string | null
    estado: $Enums.EstadoAsignacion | null
    fechaAsignacion: Date | null
    usuarioId: string | null
    inspeccionId: string | null
  }

  export type AsignacionCountAggregateOutputType = {
    id: number
    estado: number
    fechaAsignacion: number
    usuarioId: number
    inspeccionId: number
    _all: number
  }


  export type AsignacionMinAggregateInputType = {
    id?: true
    estado?: true
    fechaAsignacion?: true
    usuarioId?: true
    inspeccionId?: true
  }

  export type AsignacionMaxAggregateInputType = {
    id?: true
    estado?: true
    fechaAsignacion?: true
    usuarioId?: true
    inspeccionId?: true
  }

  export type AsignacionCountAggregateInputType = {
    id?: true
    estado?: true
    fechaAsignacion?: true
    usuarioId?: true
    inspeccionId?: true
    _all?: true
  }

  export type AsignacionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Asignacion to aggregate.
     */
    where?: AsignacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Asignacions to fetch.
     */
    orderBy?: AsignacionOrderByWithRelationInput | AsignacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AsignacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Asignacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Asignacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Asignacions
    **/
    _count?: true | AsignacionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AsignacionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AsignacionMaxAggregateInputType
  }

  export type GetAsignacionAggregateType<T extends AsignacionAggregateArgs> = {
        [P in keyof T & keyof AggregateAsignacion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAsignacion[P]>
      : GetScalarType<T[P], AggregateAsignacion[P]>
  }




  export type AsignacionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AsignacionWhereInput
    orderBy?: AsignacionOrderByWithAggregationInput | AsignacionOrderByWithAggregationInput[]
    by: AsignacionScalarFieldEnum[] | AsignacionScalarFieldEnum
    having?: AsignacionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AsignacionCountAggregateInputType | true
    _min?: AsignacionMinAggregateInputType
    _max?: AsignacionMaxAggregateInputType
  }

  export type AsignacionGroupByOutputType = {
    id: string
    estado: $Enums.EstadoAsignacion
    fechaAsignacion: Date
    usuarioId: string
    inspeccionId: string
    _count: AsignacionCountAggregateOutputType | null
    _min: AsignacionMinAggregateOutputType | null
    _max: AsignacionMaxAggregateOutputType | null
  }

  type GetAsignacionGroupByPayload<T extends AsignacionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AsignacionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AsignacionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AsignacionGroupByOutputType[P]>
            : GetScalarType<T[P], AsignacionGroupByOutputType[P]>
        }
      >
    >


  export type AsignacionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    estado?: boolean
    fechaAsignacion?: boolean
    usuarioId?: boolean
    inspeccionId?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    inspeccion?: boolean | InspeccionDefaultArgs<ExtArgs>
    registros?: boolean | Asignacion$registrosArgs<ExtArgs>
    _count?: boolean | AsignacionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["asignacion"]>

  export type AsignacionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    estado?: boolean
    fechaAsignacion?: boolean
    usuarioId?: boolean
    inspeccionId?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    inspeccion?: boolean | InspeccionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["asignacion"]>

  export type AsignacionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    estado?: boolean
    fechaAsignacion?: boolean
    usuarioId?: boolean
    inspeccionId?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    inspeccion?: boolean | InspeccionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["asignacion"]>

  export type AsignacionSelectScalar = {
    id?: boolean
    estado?: boolean
    fechaAsignacion?: boolean
    usuarioId?: boolean
    inspeccionId?: boolean
  }

  export type AsignacionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "estado" | "fechaAsignacion" | "usuarioId" | "inspeccionId", ExtArgs["result"]["asignacion"]>
  export type AsignacionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    inspeccion?: boolean | InspeccionDefaultArgs<ExtArgs>
    registros?: boolean | Asignacion$registrosArgs<ExtArgs>
    _count?: boolean | AsignacionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AsignacionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    inspeccion?: boolean | InspeccionDefaultArgs<ExtArgs>
  }
  export type AsignacionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    inspeccion?: boolean | InspeccionDefaultArgs<ExtArgs>
  }

  export type $AsignacionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Asignacion"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs>
      inspeccion: Prisma.$InspeccionPayload<ExtArgs>
      registros: Prisma.$RegistroPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      estado: $Enums.EstadoAsignacion
      fechaAsignacion: Date
      usuarioId: string
      inspeccionId: string
    }, ExtArgs["result"]["asignacion"]>
    composites: {}
  }

  type AsignacionGetPayload<S extends boolean | null | undefined | AsignacionDefaultArgs> = $Result.GetResult<Prisma.$AsignacionPayload, S>

  type AsignacionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AsignacionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AsignacionCountAggregateInputType | true
    }

  export interface AsignacionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Asignacion'], meta: { name: 'Asignacion' } }
    /**
     * Find zero or one Asignacion that matches the filter.
     * @param {AsignacionFindUniqueArgs} args - Arguments to find a Asignacion
     * @example
     * // Get one Asignacion
     * const asignacion = await prisma.asignacion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AsignacionFindUniqueArgs>(args: SelectSubset<T, AsignacionFindUniqueArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Asignacion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AsignacionFindUniqueOrThrowArgs} args - Arguments to find a Asignacion
     * @example
     * // Get one Asignacion
     * const asignacion = await prisma.asignacion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AsignacionFindUniqueOrThrowArgs>(args: SelectSubset<T, AsignacionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Asignacion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionFindFirstArgs} args - Arguments to find a Asignacion
     * @example
     * // Get one Asignacion
     * const asignacion = await prisma.asignacion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AsignacionFindFirstArgs>(args?: SelectSubset<T, AsignacionFindFirstArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Asignacion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionFindFirstOrThrowArgs} args - Arguments to find a Asignacion
     * @example
     * // Get one Asignacion
     * const asignacion = await prisma.asignacion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AsignacionFindFirstOrThrowArgs>(args?: SelectSubset<T, AsignacionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Asignacions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Asignacions
     * const asignacions = await prisma.asignacion.findMany()
     * 
     * // Get first 10 Asignacions
     * const asignacions = await prisma.asignacion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const asignacionWithIdOnly = await prisma.asignacion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AsignacionFindManyArgs>(args?: SelectSubset<T, AsignacionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Asignacion.
     * @param {AsignacionCreateArgs} args - Arguments to create a Asignacion.
     * @example
     * // Create one Asignacion
     * const Asignacion = await prisma.asignacion.create({
     *   data: {
     *     // ... data to create a Asignacion
     *   }
     * })
     * 
     */
    create<T extends AsignacionCreateArgs>(args: SelectSubset<T, AsignacionCreateArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Asignacions.
     * @param {AsignacionCreateManyArgs} args - Arguments to create many Asignacions.
     * @example
     * // Create many Asignacions
     * const asignacion = await prisma.asignacion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AsignacionCreateManyArgs>(args?: SelectSubset<T, AsignacionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Asignacions and returns the data saved in the database.
     * @param {AsignacionCreateManyAndReturnArgs} args - Arguments to create many Asignacions.
     * @example
     * // Create many Asignacions
     * const asignacion = await prisma.asignacion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Asignacions and only return the `id`
     * const asignacionWithIdOnly = await prisma.asignacion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AsignacionCreateManyAndReturnArgs>(args?: SelectSubset<T, AsignacionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Asignacion.
     * @param {AsignacionDeleteArgs} args - Arguments to delete one Asignacion.
     * @example
     * // Delete one Asignacion
     * const Asignacion = await prisma.asignacion.delete({
     *   where: {
     *     // ... filter to delete one Asignacion
     *   }
     * })
     * 
     */
    delete<T extends AsignacionDeleteArgs>(args: SelectSubset<T, AsignacionDeleteArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Asignacion.
     * @param {AsignacionUpdateArgs} args - Arguments to update one Asignacion.
     * @example
     * // Update one Asignacion
     * const asignacion = await prisma.asignacion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AsignacionUpdateArgs>(args: SelectSubset<T, AsignacionUpdateArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Asignacions.
     * @param {AsignacionDeleteManyArgs} args - Arguments to filter Asignacions to delete.
     * @example
     * // Delete a few Asignacions
     * const { count } = await prisma.asignacion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AsignacionDeleteManyArgs>(args?: SelectSubset<T, AsignacionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Asignacions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Asignacions
     * const asignacion = await prisma.asignacion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AsignacionUpdateManyArgs>(args: SelectSubset<T, AsignacionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Asignacions and returns the data updated in the database.
     * @param {AsignacionUpdateManyAndReturnArgs} args - Arguments to update many Asignacions.
     * @example
     * // Update many Asignacions
     * const asignacion = await prisma.asignacion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Asignacions and only return the `id`
     * const asignacionWithIdOnly = await prisma.asignacion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AsignacionUpdateManyAndReturnArgs>(args: SelectSubset<T, AsignacionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Asignacion.
     * @param {AsignacionUpsertArgs} args - Arguments to update or create a Asignacion.
     * @example
     * // Update or create a Asignacion
     * const asignacion = await prisma.asignacion.upsert({
     *   create: {
     *     // ... data to create a Asignacion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Asignacion we want to update
     *   }
     * })
     */
    upsert<T extends AsignacionUpsertArgs>(args: SelectSubset<T, AsignacionUpsertArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Asignacions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionCountArgs} args - Arguments to filter Asignacions to count.
     * @example
     * // Count the number of Asignacions
     * const count = await prisma.asignacion.count({
     *   where: {
     *     // ... the filter for the Asignacions we want to count
     *   }
     * })
    **/
    count<T extends AsignacionCountArgs>(
      args?: Subset<T, AsignacionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AsignacionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Asignacion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AsignacionAggregateArgs>(args: Subset<T, AsignacionAggregateArgs>): Prisma.PrismaPromise<GetAsignacionAggregateType<T>>

    /**
     * Group by Asignacion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AsignacionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AsignacionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AsignacionGroupByArgs['orderBy'] }
        : { orderBy?: AsignacionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AsignacionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAsignacionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Asignacion model
   */
  readonly fields: AsignacionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Asignacion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AsignacionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    inspeccion<T extends InspeccionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InspeccionDefaultArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    registros<T extends Asignacion$registrosArgs<ExtArgs> = {}>(args?: Subset<T, Asignacion$registrosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Asignacion model
   */
  interface AsignacionFieldRefs {
    readonly id: FieldRef<"Asignacion", 'String'>
    readonly estado: FieldRef<"Asignacion", 'EstadoAsignacion'>
    readonly fechaAsignacion: FieldRef<"Asignacion", 'DateTime'>
    readonly usuarioId: FieldRef<"Asignacion", 'String'>
    readonly inspeccionId: FieldRef<"Asignacion", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Asignacion findUnique
   */
  export type AsignacionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * Filter, which Asignacion to fetch.
     */
    where: AsignacionWhereUniqueInput
  }

  /**
   * Asignacion findUniqueOrThrow
   */
  export type AsignacionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * Filter, which Asignacion to fetch.
     */
    where: AsignacionWhereUniqueInput
  }

  /**
   * Asignacion findFirst
   */
  export type AsignacionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * Filter, which Asignacion to fetch.
     */
    where?: AsignacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Asignacions to fetch.
     */
    orderBy?: AsignacionOrderByWithRelationInput | AsignacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Asignacions.
     */
    cursor?: AsignacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Asignacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Asignacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Asignacions.
     */
    distinct?: AsignacionScalarFieldEnum | AsignacionScalarFieldEnum[]
  }

  /**
   * Asignacion findFirstOrThrow
   */
  export type AsignacionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * Filter, which Asignacion to fetch.
     */
    where?: AsignacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Asignacions to fetch.
     */
    orderBy?: AsignacionOrderByWithRelationInput | AsignacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Asignacions.
     */
    cursor?: AsignacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Asignacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Asignacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Asignacions.
     */
    distinct?: AsignacionScalarFieldEnum | AsignacionScalarFieldEnum[]
  }

  /**
   * Asignacion findMany
   */
  export type AsignacionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * Filter, which Asignacions to fetch.
     */
    where?: AsignacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Asignacions to fetch.
     */
    orderBy?: AsignacionOrderByWithRelationInput | AsignacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Asignacions.
     */
    cursor?: AsignacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Asignacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Asignacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Asignacions.
     */
    distinct?: AsignacionScalarFieldEnum | AsignacionScalarFieldEnum[]
  }

  /**
   * Asignacion create
   */
  export type AsignacionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * The data needed to create a Asignacion.
     */
    data: XOR<AsignacionCreateInput, AsignacionUncheckedCreateInput>
  }

  /**
   * Asignacion createMany
   */
  export type AsignacionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Asignacions.
     */
    data: AsignacionCreateManyInput | AsignacionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Asignacion createManyAndReturn
   */
  export type AsignacionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * The data used to create many Asignacions.
     */
    data: AsignacionCreateManyInput | AsignacionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Asignacion update
   */
  export type AsignacionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * The data needed to update a Asignacion.
     */
    data: XOR<AsignacionUpdateInput, AsignacionUncheckedUpdateInput>
    /**
     * Choose, which Asignacion to update.
     */
    where: AsignacionWhereUniqueInput
  }

  /**
   * Asignacion updateMany
   */
  export type AsignacionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Asignacions.
     */
    data: XOR<AsignacionUpdateManyMutationInput, AsignacionUncheckedUpdateManyInput>
    /**
     * Filter which Asignacions to update
     */
    where?: AsignacionWhereInput
    /**
     * Limit how many Asignacions to update.
     */
    limit?: number
  }

  /**
   * Asignacion updateManyAndReturn
   */
  export type AsignacionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * The data used to update Asignacions.
     */
    data: XOR<AsignacionUpdateManyMutationInput, AsignacionUncheckedUpdateManyInput>
    /**
     * Filter which Asignacions to update
     */
    where?: AsignacionWhereInput
    /**
     * Limit how many Asignacions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Asignacion upsert
   */
  export type AsignacionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * The filter to search for the Asignacion to update in case it exists.
     */
    where: AsignacionWhereUniqueInput
    /**
     * In case the Asignacion found by the `where` argument doesn't exist, create a new Asignacion with this data.
     */
    create: XOR<AsignacionCreateInput, AsignacionUncheckedCreateInput>
    /**
     * In case the Asignacion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AsignacionUpdateInput, AsignacionUncheckedUpdateInput>
  }

  /**
   * Asignacion delete
   */
  export type AsignacionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
    /**
     * Filter which Asignacion to delete.
     */
    where: AsignacionWhereUniqueInput
  }

  /**
   * Asignacion deleteMany
   */
  export type AsignacionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Asignacions to delete
     */
    where?: AsignacionWhereInput
    /**
     * Limit how many Asignacions to delete.
     */
    limit?: number
  }

  /**
   * Asignacion.registros
   */
  export type Asignacion$registrosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    where?: RegistroWhereInput
    orderBy?: RegistroOrderByWithRelationInput | RegistroOrderByWithRelationInput[]
    cursor?: RegistroWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegistroScalarFieldEnum | RegistroScalarFieldEnum[]
  }

  /**
   * Asignacion without action
   */
  export type AsignacionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asignacion
     */
    select?: AsignacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asignacion
     */
    omit?: AsignacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AsignacionInclude<ExtArgs> | null
  }


  /**
   * Model Registro
   */

  export type AggregateRegistro = {
    _count: RegistroCountAggregateOutputType | null
    _min: RegistroMinAggregateOutputType | null
    _max: RegistroMaxAggregateOutputType | null
  }

  export type RegistroMinAggregateOutputType = {
    id: string | null
    clientId: string | null
    observaciones: string | null
    resultado: $Enums.ResultadoInspeccion | null
    fechaRegistro: Date | null
    asignacionId: string | null
    dispositivoId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RegistroMaxAggregateOutputType = {
    id: string | null
    clientId: string | null
    observaciones: string | null
    resultado: $Enums.ResultadoInspeccion | null
    fechaRegistro: Date | null
    asignacionId: string | null
    dispositivoId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RegistroCountAggregateOutputType = {
    id: number
    clientId: number
    observaciones: number
    resultado: number
    fechaRegistro: number
    asignacionId: number
    dispositivoId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RegistroMinAggregateInputType = {
    id?: true
    clientId?: true
    observaciones?: true
    resultado?: true
    fechaRegistro?: true
    asignacionId?: true
    dispositivoId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RegistroMaxAggregateInputType = {
    id?: true
    clientId?: true
    observaciones?: true
    resultado?: true
    fechaRegistro?: true
    asignacionId?: true
    dispositivoId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RegistroCountAggregateInputType = {
    id?: true
    clientId?: true
    observaciones?: true
    resultado?: true
    fechaRegistro?: true
    asignacionId?: true
    dispositivoId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RegistroAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Registro to aggregate.
     */
    where?: RegistroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registros to fetch.
     */
    orderBy?: RegistroOrderByWithRelationInput | RegistroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RegistroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Registros
    **/
    _count?: true | RegistroCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RegistroMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RegistroMaxAggregateInputType
  }

  export type GetRegistroAggregateType<T extends RegistroAggregateArgs> = {
        [P in keyof T & keyof AggregateRegistro]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRegistro[P]>
      : GetScalarType<T[P], AggregateRegistro[P]>
  }




  export type RegistroGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegistroWhereInput
    orderBy?: RegistroOrderByWithAggregationInput | RegistroOrderByWithAggregationInput[]
    by: RegistroScalarFieldEnum[] | RegistroScalarFieldEnum
    having?: RegistroScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RegistroCountAggregateInputType | true
    _min?: RegistroMinAggregateInputType
    _max?: RegistroMaxAggregateInputType
  }

  export type RegistroGroupByOutputType = {
    id: string
    clientId: string
    observaciones: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro: Date
    asignacionId: string
    dispositivoId: string | null
    createdAt: Date
    updatedAt: Date
    _count: RegistroCountAggregateOutputType | null
    _min: RegistroMinAggregateOutputType | null
    _max: RegistroMaxAggregateOutputType | null
  }

  type GetRegistroGroupByPayload<T extends RegistroGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RegistroGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RegistroGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RegistroGroupByOutputType[P]>
            : GetScalarType<T[P], RegistroGroupByOutputType[P]>
        }
      >
    >


  export type RegistroSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clientId?: boolean
    observaciones?: boolean
    resultado?: boolean
    fechaRegistro?: boolean
    asignacionId?: boolean
    dispositivoId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    asignacion?: boolean | AsignacionDefaultArgs<ExtArgs>
    dispositivo?: boolean | Registro$dispositivoArgs<ExtArgs>
    fotografias?: boolean | Registro$fotografiasArgs<ExtArgs>
    _count?: boolean | RegistroCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["registro"]>

  export type RegistroSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clientId?: boolean
    observaciones?: boolean
    resultado?: boolean
    fechaRegistro?: boolean
    asignacionId?: boolean
    dispositivoId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    asignacion?: boolean | AsignacionDefaultArgs<ExtArgs>
    dispositivo?: boolean | Registro$dispositivoArgs<ExtArgs>
  }, ExtArgs["result"]["registro"]>

  export type RegistroSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clientId?: boolean
    observaciones?: boolean
    resultado?: boolean
    fechaRegistro?: boolean
    asignacionId?: boolean
    dispositivoId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    asignacion?: boolean | AsignacionDefaultArgs<ExtArgs>
    dispositivo?: boolean | Registro$dispositivoArgs<ExtArgs>
  }, ExtArgs["result"]["registro"]>

  export type RegistroSelectScalar = {
    id?: boolean
    clientId?: boolean
    observaciones?: boolean
    resultado?: boolean
    fechaRegistro?: boolean
    asignacionId?: boolean
    dispositivoId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RegistroOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "clientId" | "observaciones" | "resultado" | "fechaRegistro" | "asignacionId" | "dispositivoId" | "createdAt" | "updatedAt", ExtArgs["result"]["registro"]>
  export type RegistroInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asignacion?: boolean | AsignacionDefaultArgs<ExtArgs>
    dispositivo?: boolean | Registro$dispositivoArgs<ExtArgs>
    fotografias?: boolean | Registro$fotografiasArgs<ExtArgs>
    _count?: boolean | RegistroCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RegistroIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asignacion?: boolean | AsignacionDefaultArgs<ExtArgs>
    dispositivo?: boolean | Registro$dispositivoArgs<ExtArgs>
  }
  export type RegistroIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asignacion?: boolean | AsignacionDefaultArgs<ExtArgs>
    dispositivo?: boolean | Registro$dispositivoArgs<ExtArgs>
  }

  export type $RegistroPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Registro"
    objects: {
      asignacion: Prisma.$AsignacionPayload<ExtArgs>
      dispositivo: Prisma.$DispositivoPayload<ExtArgs> | null
      fotografias: Prisma.$FotografiaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      clientId: string
      observaciones: string | null
      resultado: $Enums.ResultadoInspeccion
      fechaRegistro: Date
      asignacionId: string
      dispositivoId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["registro"]>
    composites: {}
  }

  type RegistroGetPayload<S extends boolean | null | undefined | RegistroDefaultArgs> = $Result.GetResult<Prisma.$RegistroPayload, S>

  type RegistroCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RegistroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RegistroCountAggregateInputType | true
    }

  export interface RegistroDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Registro'], meta: { name: 'Registro' } }
    /**
     * Find zero or one Registro that matches the filter.
     * @param {RegistroFindUniqueArgs} args - Arguments to find a Registro
     * @example
     * // Get one Registro
     * const registro = await prisma.registro.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RegistroFindUniqueArgs>(args: SelectSubset<T, RegistroFindUniqueArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Registro that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RegistroFindUniqueOrThrowArgs} args - Arguments to find a Registro
     * @example
     * // Get one Registro
     * const registro = await prisma.registro.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RegistroFindUniqueOrThrowArgs>(args: SelectSubset<T, RegistroFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Registro that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroFindFirstArgs} args - Arguments to find a Registro
     * @example
     * // Get one Registro
     * const registro = await prisma.registro.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RegistroFindFirstArgs>(args?: SelectSubset<T, RegistroFindFirstArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Registro that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroFindFirstOrThrowArgs} args - Arguments to find a Registro
     * @example
     * // Get one Registro
     * const registro = await prisma.registro.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RegistroFindFirstOrThrowArgs>(args?: SelectSubset<T, RegistroFindFirstOrThrowArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Registros that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Registros
     * const registros = await prisma.registro.findMany()
     * 
     * // Get first 10 Registros
     * const registros = await prisma.registro.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const registroWithIdOnly = await prisma.registro.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RegistroFindManyArgs>(args?: SelectSubset<T, RegistroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Registro.
     * @param {RegistroCreateArgs} args - Arguments to create a Registro.
     * @example
     * // Create one Registro
     * const Registro = await prisma.registro.create({
     *   data: {
     *     // ... data to create a Registro
     *   }
     * })
     * 
     */
    create<T extends RegistroCreateArgs>(args: SelectSubset<T, RegistroCreateArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Registros.
     * @param {RegistroCreateManyArgs} args - Arguments to create many Registros.
     * @example
     * // Create many Registros
     * const registro = await prisma.registro.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RegistroCreateManyArgs>(args?: SelectSubset<T, RegistroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Registros and returns the data saved in the database.
     * @param {RegistroCreateManyAndReturnArgs} args - Arguments to create many Registros.
     * @example
     * // Create many Registros
     * const registro = await prisma.registro.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Registros and only return the `id`
     * const registroWithIdOnly = await prisma.registro.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RegistroCreateManyAndReturnArgs>(args?: SelectSubset<T, RegistroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Registro.
     * @param {RegistroDeleteArgs} args - Arguments to delete one Registro.
     * @example
     * // Delete one Registro
     * const Registro = await prisma.registro.delete({
     *   where: {
     *     // ... filter to delete one Registro
     *   }
     * })
     * 
     */
    delete<T extends RegistroDeleteArgs>(args: SelectSubset<T, RegistroDeleteArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Registro.
     * @param {RegistroUpdateArgs} args - Arguments to update one Registro.
     * @example
     * // Update one Registro
     * const registro = await prisma.registro.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RegistroUpdateArgs>(args: SelectSubset<T, RegistroUpdateArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Registros.
     * @param {RegistroDeleteManyArgs} args - Arguments to filter Registros to delete.
     * @example
     * // Delete a few Registros
     * const { count } = await prisma.registro.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RegistroDeleteManyArgs>(args?: SelectSubset<T, RegistroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Registros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Registros
     * const registro = await prisma.registro.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RegistroUpdateManyArgs>(args: SelectSubset<T, RegistroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Registros and returns the data updated in the database.
     * @param {RegistroUpdateManyAndReturnArgs} args - Arguments to update many Registros.
     * @example
     * // Update many Registros
     * const registro = await prisma.registro.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Registros and only return the `id`
     * const registroWithIdOnly = await prisma.registro.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RegistroUpdateManyAndReturnArgs>(args: SelectSubset<T, RegistroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Registro.
     * @param {RegistroUpsertArgs} args - Arguments to update or create a Registro.
     * @example
     * // Update or create a Registro
     * const registro = await prisma.registro.upsert({
     *   create: {
     *     // ... data to create a Registro
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Registro we want to update
     *   }
     * })
     */
    upsert<T extends RegistroUpsertArgs>(args: SelectSubset<T, RegistroUpsertArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Registros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroCountArgs} args - Arguments to filter Registros to count.
     * @example
     * // Count the number of Registros
     * const count = await prisma.registro.count({
     *   where: {
     *     // ... the filter for the Registros we want to count
     *   }
     * })
    **/
    count<T extends RegistroCountArgs>(
      args?: Subset<T, RegistroCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RegistroCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Registro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RegistroAggregateArgs>(args: Subset<T, RegistroAggregateArgs>): Prisma.PrismaPromise<GetRegistroAggregateType<T>>

    /**
     * Group by Registro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegistroGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RegistroGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RegistroGroupByArgs['orderBy'] }
        : { orderBy?: RegistroGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RegistroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegistroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Registro model
   */
  readonly fields: RegistroFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Registro.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RegistroClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    asignacion<T extends AsignacionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AsignacionDefaultArgs<ExtArgs>>): Prisma__AsignacionClient<$Result.GetResult<Prisma.$AsignacionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    dispositivo<T extends Registro$dispositivoArgs<ExtArgs> = {}>(args?: Subset<T, Registro$dispositivoArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    fotografias<T extends Registro$fotografiasArgs<ExtArgs> = {}>(args?: Subset<T, Registro$fotografiasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Registro model
   */
  interface RegistroFieldRefs {
    readonly id: FieldRef<"Registro", 'String'>
    readonly clientId: FieldRef<"Registro", 'String'>
    readonly observaciones: FieldRef<"Registro", 'String'>
    readonly resultado: FieldRef<"Registro", 'ResultadoInspeccion'>
    readonly fechaRegistro: FieldRef<"Registro", 'DateTime'>
    readonly asignacionId: FieldRef<"Registro", 'String'>
    readonly dispositivoId: FieldRef<"Registro", 'String'>
    readonly createdAt: FieldRef<"Registro", 'DateTime'>
    readonly updatedAt: FieldRef<"Registro", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Registro findUnique
   */
  export type RegistroFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * Filter, which Registro to fetch.
     */
    where: RegistroWhereUniqueInput
  }

  /**
   * Registro findUniqueOrThrow
   */
  export type RegistroFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * Filter, which Registro to fetch.
     */
    where: RegistroWhereUniqueInput
  }

  /**
   * Registro findFirst
   */
  export type RegistroFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * Filter, which Registro to fetch.
     */
    where?: RegistroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registros to fetch.
     */
    orderBy?: RegistroOrderByWithRelationInput | RegistroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Registros.
     */
    cursor?: RegistroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Registros.
     */
    distinct?: RegistroScalarFieldEnum | RegistroScalarFieldEnum[]
  }

  /**
   * Registro findFirstOrThrow
   */
  export type RegistroFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * Filter, which Registro to fetch.
     */
    where?: RegistroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registros to fetch.
     */
    orderBy?: RegistroOrderByWithRelationInput | RegistroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Registros.
     */
    cursor?: RegistroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Registros.
     */
    distinct?: RegistroScalarFieldEnum | RegistroScalarFieldEnum[]
  }

  /**
   * Registro findMany
   */
  export type RegistroFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * Filter, which Registros to fetch.
     */
    where?: RegistroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Registros to fetch.
     */
    orderBy?: RegistroOrderByWithRelationInput | RegistroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Registros.
     */
    cursor?: RegistroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Registros.
     */
    distinct?: RegistroScalarFieldEnum | RegistroScalarFieldEnum[]
  }

  /**
   * Registro create
   */
  export type RegistroCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * The data needed to create a Registro.
     */
    data: XOR<RegistroCreateInput, RegistroUncheckedCreateInput>
  }

  /**
   * Registro createMany
   */
  export type RegistroCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Registros.
     */
    data: RegistroCreateManyInput | RegistroCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Registro createManyAndReturn
   */
  export type RegistroCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * The data used to create many Registros.
     */
    data: RegistroCreateManyInput | RegistroCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Registro update
   */
  export type RegistroUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * The data needed to update a Registro.
     */
    data: XOR<RegistroUpdateInput, RegistroUncheckedUpdateInput>
    /**
     * Choose, which Registro to update.
     */
    where: RegistroWhereUniqueInput
  }

  /**
   * Registro updateMany
   */
  export type RegistroUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Registros.
     */
    data: XOR<RegistroUpdateManyMutationInput, RegistroUncheckedUpdateManyInput>
    /**
     * Filter which Registros to update
     */
    where?: RegistroWhereInput
    /**
     * Limit how many Registros to update.
     */
    limit?: number
  }

  /**
   * Registro updateManyAndReturn
   */
  export type RegistroUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * The data used to update Registros.
     */
    data: XOR<RegistroUpdateManyMutationInput, RegistroUncheckedUpdateManyInput>
    /**
     * Filter which Registros to update
     */
    where?: RegistroWhereInput
    /**
     * Limit how many Registros to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Registro upsert
   */
  export type RegistroUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * The filter to search for the Registro to update in case it exists.
     */
    where: RegistroWhereUniqueInput
    /**
     * In case the Registro found by the `where` argument doesn't exist, create a new Registro with this data.
     */
    create: XOR<RegistroCreateInput, RegistroUncheckedCreateInput>
    /**
     * In case the Registro was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RegistroUpdateInput, RegistroUncheckedUpdateInput>
  }

  /**
   * Registro delete
   */
  export type RegistroDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    /**
     * Filter which Registro to delete.
     */
    where: RegistroWhereUniqueInput
  }

  /**
   * Registro deleteMany
   */
  export type RegistroDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Registros to delete
     */
    where?: RegistroWhereInput
    /**
     * Limit how many Registros to delete.
     */
    limit?: number
  }

  /**
   * Registro.dispositivo
   */
  export type Registro$dispositivoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    where?: DispositivoWhereInput
  }

  /**
   * Registro.fotografias
   */
  export type Registro$fotografiasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    where?: FotografiaWhereInput
    orderBy?: FotografiaOrderByWithRelationInput | FotografiaOrderByWithRelationInput[]
    cursor?: FotografiaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FotografiaScalarFieldEnum | FotografiaScalarFieldEnum[]
  }

  /**
   * Registro without action
   */
  export type RegistroDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
  }


  /**
   * Model Fotografia
   */

  export type AggregateFotografia = {
    _count: FotografiaCountAggregateOutputType | null
    _avg: FotografiaAvgAggregateOutputType | null
    _sum: FotografiaSumAggregateOutputType | null
    _min: FotografiaMinAggregateOutputType | null
    _max: FotografiaMaxAggregateOutputType | null
  }

  export type FotografiaAvgAggregateOutputType = {
    tamano: number | null
  }

  export type FotografiaSumAggregateOutputType = {
    tamano: number | null
  }

  export type FotografiaMinAggregateOutputType = {
    id: string | null
    url: string | null
    nombre: string | null
    tipoMime: string | null
    tamano: number | null
    registroId: string | null
    createdAt: Date | null
  }

  export type FotografiaMaxAggregateOutputType = {
    id: string | null
    url: string | null
    nombre: string | null
    tipoMime: string | null
    tamano: number | null
    registroId: string | null
    createdAt: Date | null
  }

  export type FotografiaCountAggregateOutputType = {
    id: number
    url: number
    nombre: number
    tipoMime: number
    tamano: number
    registroId: number
    createdAt: number
    _all: number
  }


  export type FotografiaAvgAggregateInputType = {
    tamano?: true
  }

  export type FotografiaSumAggregateInputType = {
    tamano?: true
  }

  export type FotografiaMinAggregateInputType = {
    id?: true
    url?: true
    nombre?: true
    tipoMime?: true
    tamano?: true
    registroId?: true
    createdAt?: true
  }

  export type FotografiaMaxAggregateInputType = {
    id?: true
    url?: true
    nombre?: true
    tipoMime?: true
    tamano?: true
    registroId?: true
    createdAt?: true
  }

  export type FotografiaCountAggregateInputType = {
    id?: true
    url?: true
    nombre?: true
    tipoMime?: true
    tamano?: true
    registroId?: true
    createdAt?: true
    _all?: true
  }

  export type FotografiaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fotografia to aggregate.
     */
    where?: FotografiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fotografias to fetch.
     */
    orderBy?: FotografiaOrderByWithRelationInput | FotografiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FotografiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fotografias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fotografias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fotografias
    **/
    _count?: true | FotografiaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FotografiaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FotografiaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FotografiaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FotografiaMaxAggregateInputType
  }

  export type GetFotografiaAggregateType<T extends FotografiaAggregateArgs> = {
        [P in keyof T & keyof AggregateFotografia]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFotografia[P]>
      : GetScalarType<T[P], AggregateFotografia[P]>
  }




  export type FotografiaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FotografiaWhereInput
    orderBy?: FotografiaOrderByWithAggregationInput | FotografiaOrderByWithAggregationInput[]
    by: FotografiaScalarFieldEnum[] | FotografiaScalarFieldEnum
    having?: FotografiaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FotografiaCountAggregateInputType | true
    _avg?: FotografiaAvgAggregateInputType
    _sum?: FotografiaSumAggregateInputType
    _min?: FotografiaMinAggregateInputType
    _max?: FotografiaMaxAggregateInputType
  }

  export type FotografiaGroupByOutputType = {
    id: string
    url: string
    nombre: string | null
    tipoMime: string | null
    tamano: number | null
    registroId: string
    createdAt: Date
    _count: FotografiaCountAggregateOutputType | null
    _avg: FotografiaAvgAggregateOutputType | null
    _sum: FotografiaSumAggregateOutputType | null
    _min: FotografiaMinAggregateOutputType | null
    _max: FotografiaMaxAggregateOutputType | null
  }

  type GetFotografiaGroupByPayload<T extends FotografiaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FotografiaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FotografiaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FotografiaGroupByOutputType[P]>
            : GetScalarType<T[P], FotografiaGroupByOutputType[P]>
        }
      >
    >


  export type FotografiaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    url?: boolean
    nombre?: boolean
    tipoMime?: boolean
    tamano?: boolean
    registroId?: boolean
    createdAt?: boolean
    registro?: boolean | RegistroDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fotografia"]>

  export type FotografiaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    url?: boolean
    nombre?: boolean
    tipoMime?: boolean
    tamano?: boolean
    registroId?: boolean
    createdAt?: boolean
    registro?: boolean | RegistroDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fotografia"]>

  export type FotografiaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    url?: boolean
    nombre?: boolean
    tipoMime?: boolean
    tamano?: boolean
    registroId?: boolean
    createdAt?: boolean
    registro?: boolean | RegistroDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fotografia"]>

  export type FotografiaSelectScalar = {
    id?: boolean
    url?: boolean
    nombre?: boolean
    tipoMime?: boolean
    tamano?: boolean
    registroId?: boolean
    createdAt?: boolean
  }

  export type FotografiaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "url" | "nombre" | "tipoMime" | "tamano" | "registroId" | "createdAt", ExtArgs["result"]["fotografia"]>
  export type FotografiaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registro?: boolean | RegistroDefaultArgs<ExtArgs>
  }
  export type FotografiaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registro?: boolean | RegistroDefaultArgs<ExtArgs>
  }
  export type FotografiaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registro?: boolean | RegistroDefaultArgs<ExtArgs>
  }

  export type $FotografiaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fotografia"
    objects: {
      registro: Prisma.$RegistroPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      url: string
      nombre: string | null
      tipoMime: string | null
      tamano: number | null
      registroId: string
      createdAt: Date
    }, ExtArgs["result"]["fotografia"]>
    composites: {}
  }

  type FotografiaGetPayload<S extends boolean | null | undefined | FotografiaDefaultArgs> = $Result.GetResult<Prisma.$FotografiaPayload, S>

  type FotografiaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FotografiaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FotografiaCountAggregateInputType | true
    }

  export interface FotografiaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fotografia'], meta: { name: 'Fotografia' } }
    /**
     * Find zero or one Fotografia that matches the filter.
     * @param {FotografiaFindUniqueArgs} args - Arguments to find a Fotografia
     * @example
     * // Get one Fotografia
     * const fotografia = await prisma.fotografia.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FotografiaFindUniqueArgs>(args: SelectSubset<T, FotografiaFindUniqueArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Fotografia that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FotografiaFindUniqueOrThrowArgs} args - Arguments to find a Fotografia
     * @example
     * // Get one Fotografia
     * const fotografia = await prisma.fotografia.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FotografiaFindUniqueOrThrowArgs>(args: SelectSubset<T, FotografiaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fotografia that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaFindFirstArgs} args - Arguments to find a Fotografia
     * @example
     * // Get one Fotografia
     * const fotografia = await prisma.fotografia.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FotografiaFindFirstArgs>(args?: SelectSubset<T, FotografiaFindFirstArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fotografia that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaFindFirstOrThrowArgs} args - Arguments to find a Fotografia
     * @example
     * // Get one Fotografia
     * const fotografia = await prisma.fotografia.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FotografiaFindFirstOrThrowArgs>(args?: SelectSubset<T, FotografiaFindFirstOrThrowArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Fotografias that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fotografias
     * const fotografias = await prisma.fotografia.findMany()
     * 
     * // Get first 10 Fotografias
     * const fotografias = await prisma.fotografia.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fotografiaWithIdOnly = await prisma.fotografia.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FotografiaFindManyArgs>(args?: SelectSubset<T, FotografiaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Fotografia.
     * @param {FotografiaCreateArgs} args - Arguments to create a Fotografia.
     * @example
     * // Create one Fotografia
     * const Fotografia = await prisma.fotografia.create({
     *   data: {
     *     // ... data to create a Fotografia
     *   }
     * })
     * 
     */
    create<T extends FotografiaCreateArgs>(args: SelectSubset<T, FotografiaCreateArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Fotografias.
     * @param {FotografiaCreateManyArgs} args - Arguments to create many Fotografias.
     * @example
     * // Create many Fotografias
     * const fotografia = await prisma.fotografia.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FotografiaCreateManyArgs>(args?: SelectSubset<T, FotografiaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Fotografias and returns the data saved in the database.
     * @param {FotografiaCreateManyAndReturnArgs} args - Arguments to create many Fotografias.
     * @example
     * // Create many Fotografias
     * const fotografia = await prisma.fotografia.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Fotografias and only return the `id`
     * const fotografiaWithIdOnly = await prisma.fotografia.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FotografiaCreateManyAndReturnArgs>(args?: SelectSubset<T, FotografiaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Fotografia.
     * @param {FotografiaDeleteArgs} args - Arguments to delete one Fotografia.
     * @example
     * // Delete one Fotografia
     * const Fotografia = await prisma.fotografia.delete({
     *   where: {
     *     // ... filter to delete one Fotografia
     *   }
     * })
     * 
     */
    delete<T extends FotografiaDeleteArgs>(args: SelectSubset<T, FotografiaDeleteArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Fotografia.
     * @param {FotografiaUpdateArgs} args - Arguments to update one Fotografia.
     * @example
     * // Update one Fotografia
     * const fotografia = await prisma.fotografia.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FotografiaUpdateArgs>(args: SelectSubset<T, FotografiaUpdateArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Fotografias.
     * @param {FotografiaDeleteManyArgs} args - Arguments to filter Fotografias to delete.
     * @example
     * // Delete a few Fotografias
     * const { count } = await prisma.fotografia.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FotografiaDeleteManyArgs>(args?: SelectSubset<T, FotografiaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fotografias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fotografias
     * const fotografia = await prisma.fotografia.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FotografiaUpdateManyArgs>(args: SelectSubset<T, FotografiaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fotografias and returns the data updated in the database.
     * @param {FotografiaUpdateManyAndReturnArgs} args - Arguments to update many Fotografias.
     * @example
     * // Update many Fotografias
     * const fotografia = await prisma.fotografia.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Fotografias and only return the `id`
     * const fotografiaWithIdOnly = await prisma.fotografia.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FotografiaUpdateManyAndReturnArgs>(args: SelectSubset<T, FotografiaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Fotografia.
     * @param {FotografiaUpsertArgs} args - Arguments to update or create a Fotografia.
     * @example
     * // Update or create a Fotografia
     * const fotografia = await prisma.fotografia.upsert({
     *   create: {
     *     // ... data to create a Fotografia
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fotografia we want to update
     *   }
     * })
     */
    upsert<T extends FotografiaUpsertArgs>(args: SelectSubset<T, FotografiaUpsertArgs<ExtArgs>>): Prisma__FotografiaClient<$Result.GetResult<Prisma.$FotografiaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Fotografias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaCountArgs} args - Arguments to filter Fotografias to count.
     * @example
     * // Count the number of Fotografias
     * const count = await prisma.fotografia.count({
     *   where: {
     *     // ... the filter for the Fotografias we want to count
     *   }
     * })
    **/
    count<T extends FotografiaCountArgs>(
      args?: Subset<T, FotografiaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FotografiaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fotografia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FotografiaAggregateArgs>(args: Subset<T, FotografiaAggregateArgs>): Prisma.PrismaPromise<GetFotografiaAggregateType<T>>

    /**
     * Group by Fotografia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FotografiaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FotografiaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FotografiaGroupByArgs['orderBy'] }
        : { orderBy?: FotografiaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FotografiaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFotografiaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fotografia model
   */
  readonly fields: FotografiaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fotografia.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FotografiaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    registro<T extends RegistroDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegistroDefaultArgs<ExtArgs>>): Prisma__RegistroClient<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Fotografia model
   */
  interface FotografiaFieldRefs {
    readonly id: FieldRef<"Fotografia", 'String'>
    readonly url: FieldRef<"Fotografia", 'String'>
    readonly nombre: FieldRef<"Fotografia", 'String'>
    readonly tipoMime: FieldRef<"Fotografia", 'String'>
    readonly tamano: FieldRef<"Fotografia", 'Int'>
    readonly registroId: FieldRef<"Fotografia", 'String'>
    readonly createdAt: FieldRef<"Fotografia", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Fotografia findUnique
   */
  export type FotografiaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * Filter, which Fotografia to fetch.
     */
    where: FotografiaWhereUniqueInput
  }

  /**
   * Fotografia findUniqueOrThrow
   */
  export type FotografiaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * Filter, which Fotografia to fetch.
     */
    where: FotografiaWhereUniqueInput
  }

  /**
   * Fotografia findFirst
   */
  export type FotografiaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * Filter, which Fotografia to fetch.
     */
    where?: FotografiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fotografias to fetch.
     */
    orderBy?: FotografiaOrderByWithRelationInput | FotografiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fotografias.
     */
    cursor?: FotografiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fotografias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fotografias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fotografias.
     */
    distinct?: FotografiaScalarFieldEnum | FotografiaScalarFieldEnum[]
  }

  /**
   * Fotografia findFirstOrThrow
   */
  export type FotografiaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * Filter, which Fotografia to fetch.
     */
    where?: FotografiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fotografias to fetch.
     */
    orderBy?: FotografiaOrderByWithRelationInput | FotografiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fotografias.
     */
    cursor?: FotografiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fotografias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fotografias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fotografias.
     */
    distinct?: FotografiaScalarFieldEnum | FotografiaScalarFieldEnum[]
  }

  /**
   * Fotografia findMany
   */
  export type FotografiaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * Filter, which Fotografias to fetch.
     */
    where?: FotografiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fotografias to fetch.
     */
    orderBy?: FotografiaOrderByWithRelationInput | FotografiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fotografias.
     */
    cursor?: FotografiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fotografias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fotografias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fotografias.
     */
    distinct?: FotografiaScalarFieldEnum | FotografiaScalarFieldEnum[]
  }

  /**
   * Fotografia create
   */
  export type FotografiaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * The data needed to create a Fotografia.
     */
    data: XOR<FotografiaCreateInput, FotografiaUncheckedCreateInput>
  }

  /**
   * Fotografia createMany
   */
  export type FotografiaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fotografias.
     */
    data: FotografiaCreateManyInput | FotografiaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fotografia createManyAndReturn
   */
  export type FotografiaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * The data used to create many Fotografias.
     */
    data: FotografiaCreateManyInput | FotografiaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Fotografia update
   */
  export type FotografiaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * The data needed to update a Fotografia.
     */
    data: XOR<FotografiaUpdateInput, FotografiaUncheckedUpdateInput>
    /**
     * Choose, which Fotografia to update.
     */
    where: FotografiaWhereUniqueInput
  }

  /**
   * Fotografia updateMany
   */
  export type FotografiaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fotografias.
     */
    data: XOR<FotografiaUpdateManyMutationInput, FotografiaUncheckedUpdateManyInput>
    /**
     * Filter which Fotografias to update
     */
    where?: FotografiaWhereInput
    /**
     * Limit how many Fotografias to update.
     */
    limit?: number
  }

  /**
   * Fotografia updateManyAndReturn
   */
  export type FotografiaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * The data used to update Fotografias.
     */
    data: XOR<FotografiaUpdateManyMutationInput, FotografiaUncheckedUpdateManyInput>
    /**
     * Filter which Fotografias to update
     */
    where?: FotografiaWhereInput
    /**
     * Limit how many Fotografias to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Fotografia upsert
   */
  export type FotografiaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * The filter to search for the Fotografia to update in case it exists.
     */
    where: FotografiaWhereUniqueInput
    /**
     * In case the Fotografia found by the `where` argument doesn't exist, create a new Fotografia with this data.
     */
    create: XOR<FotografiaCreateInput, FotografiaUncheckedCreateInput>
    /**
     * In case the Fotografia was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FotografiaUpdateInput, FotografiaUncheckedUpdateInput>
  }

  /**
   * Fotografia delete
   */
  export type FotografiaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
    /**
     * Filter which Fotografia to delete.
     */
    where: FotografiaWhereUniqueInput
  }

  /**
   * Fotografia deleteMany
   */
  export type FotografiaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fotografias to delete
     */
    where?: FotografiaWhereInput
    /**
     * Limit how many Fotografias to delete.
     */
    limit?: number
  }

  /**
   * Fotografia without action
   */
  export type FotografiaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fotografia
     */
    select?: FotografiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fotografia
     */
    omit?: FotografiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FotografiaInclude<ExtArgs> | null
  }


  /**
   * Model Dispositivo
   */

  export type AggregateDispositivo = {
    _count: DispositivoCountAggregateOutputType | null
    _min: DispositivoMinAggregateOutputType | null
    _max: DispositivoMaxAggregateOutputType | null
  }

  export type DispositivoMinAggregateOutputType = {
    id: string | null
    identificador: string | null
    nombre: string | null
    ultimaConexion: Date | null
    usuarioId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DispositivoMaxAggregateOutputType = {
    id: string | null
    identificador: string | null
    nombre: string | null
    ultimaConexion: Date | null
    usuarioId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DispositivoCountAggregateOutputType = {
    id: number
    identificador: number
    nombre: number
    ultimaConexion: number
    usuarioId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DispositivoMinAggregateInputType = {
    id?: true
    identificador?: true
    nombre?: true
    ultimaConexion?: true
    usuarioId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DispositivoMaxAggregateInputType = {
    id?: true
    identificador?: true
    nombre?: true
    ultimaConexion?: true
    usuarioId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DispositivoCountAggregateInputType = {
    id?: true
    identificador?: true
    nombre?: true
    ultimaConexion?: true
    usuarioId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DispositivoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Dispositivo to aggregate.
     */
    where?: DispositivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dispositivos to fetch.
     */
    orderBy?: DispositivoOrderByWithRelationInput | DispositivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DispositivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dispositivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dispositivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Dispositivos
    **/
    _count?: true | DispositivoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DispositivoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DispositivoMaxAggregateInputType
  }

  export type GetDispositivoAggregateType<T extends DispositivoAggregateArgs> = {
        [P in keyof T & keyof AggregateDispositivo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDispositivo[P]>
      : GetScalarType<T[P], AggregateDispositivo[P]>
  }




  export type DispositivoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DispositivoWhereInput
    orderBy?: DispositivoOrderByWithAggregationInput | DispositivoOrderByWithAggregationInput[]
    by: DispositivoScalarFieldEnum[] | DispositivoScalarFieldEnum
    having?: DispositivoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DispositivoCountAggregateInputType | true
    _min?: DispositivoMinAggregateInputType
    _max?: DispositivoMaxAggregateInputType
  }

  export type DispositivoGroupByOutputType = {
    id: string
    identificador: string
    nombre: string | null
    ultimaConexion: Date | null
    usuarioId: string
    createdAt: Date
    updatedAt: Date
    _count: DispositivoCountAggregateOutputType | null
    _min: DispositivoMinAggregateOutputType | null
    _max: DispositivoMaxAggregateOutputType | null
  }

  type GetDispositivoGroupByPayload<T extends DispositivoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DispositivoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DispositivoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DispositivoGroupByOutputType[P]>
            : GetScalarType<T[P], DispositivoGroupByOutputType[P]>
        }
      >
    >


  export type DispositivoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    identificador?: boolean
    nombre?: boolean
    ultimaConexion?: boolean
    usuarioId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    registros?: boolean | Dispositivo$registrosArgs<ExtArgs>
    _count?: boolean | DispositivoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dispositivo"]>

  export type DispositivoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    identificador?: boolean
    nombre?: boolean
    ultimaConexion?: boolean
    usuarioId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dispositivo"]>

  export type DispositivoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    identificador?: boolean
    nombre?: boolean
    ultimaConexion?: boolean
    usuarioId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dispositivo"]>

  export type DispositivoSelectScalar = {
    id?: boolean
    identificador?: boolean
    nombre?: boolean
    ultimaConexion?: boolean
    usuarioId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DispositivoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "identificador" | "nombre" | "ultimaConexion" | "usuarioId" | "createdAt" | "updatedAt", ExtArgs["result"]["dispositivo"]>
  export type DispositivoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    registros?: boolean | Dispositivo$registrosArgs<ExtArgs>
    _count?: boolean | DispositivoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DispositivoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type DispositivoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $DispositivoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Dispositivo"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs>
      registros: Prisma.$RegistroPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      identificador: string
      nombre: string | null
      ultimaConexion: Date | null
      usuarioId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["dispositivo"]>
    composites: {}
  }

  type DispositivoGetPayload<S extends boolean | null | undefined | DispositivoDefaultArgs> = $Result.GetResult<Prisma.$DispositivoPayload, S>

  type DispositivoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DispositivoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DispositivoCountAggregateInputType | true
    }

  export interface DispositivoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Dispositivo'], meta: { name: 'Dispositivo' } }
    /**
     * Find zero or one Dispositivo that matches the filter.
     * @param {DispositivoFindUniqueArgs} args - Arguments to find a Dispositivo
     * @example
     * // Get one Dispositivo
     * const dispositivo = await prisma.dispositivo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DispositivoFindUniqueArgs>(args: SelectSubset<T, DispositivoFindUniqueArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Dispositivo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DispositivoFindUniqueOrThrowArgs} args - Arguments to find a Dispositivo
     * @example
     * // Get one Dispositivo
     * const dispositivo = await prisma.dispositivo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DispositivoFindUniqueOrThrowArgs>(args: SelectSubset<T, DispositivoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dispositivo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoFindFirstArgs} args - Arguments to find a Dispositivo
     * @example
     * // Get one Dispositivo
     * const dispositivo = await prisma.dispositivo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DispositivoFindFirstArgs>(args?: SelectSubset<T, DispositivoFindFirstArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dispositivo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoFindFirstOrThrowArgs} args - Arguments to find a Dispositivo
     * @example
     * // Get one Dispositivo
     * const dispositivo = await prisma.dispositivo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DispositivoFindFirstOrThrowArgs>(args?: SelectSubset<T, DispositivoFindFirstOrThrowArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Dispositivos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Dispositivos
     * const dispositivos = await prisma.dispositivo.findMany()
     * 
     * // Get first 10 Dispositivos
     * const dispositivos = await prisma.dispositivo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const dispositivoWithIdOnly = await prisma.dispositivo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DispositivoFindManyArgs>(args?: SelectSubset<T, DispositivoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Dispositivo.
     * @param {DispositivoCreateArgs} args - Arguments to create a Dispositivo.
     * @example
     * // Create one Dispositivo
     * const Dispositivo = await prisma.dispositivo.create({
     *   data: {
     *     // ... data to create a Dispositivo
     *   }
     * })
     * 
     */
    create<T extends DispositivoCreateArgs>(args: SelectSubset<T, DispositivoCreateArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Dispositivos.
     * @param {DispositivoCreateManyArgs} args - Arguments to create many Dispositivos.
     * @example
     * // Create many Dispositivos
     * const dispositivo = await prisma.dispositivo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DispositivoCreateManyArgs>(args?: SelectSubset<T, DispositivoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Dispositivos and returns the data saved in the database.
     * @param {DispositivoCreateManyAndReturnArgs} args - Arguments to create many Dispositivos.
     * @example
     * // Create many Dispositivos
     * const dispositivo = await prisma.dispositivo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Dispositivos and only return the `id`
     * const dispositivoWithIdOnly = await prisma.dispositivo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DispositivoCreateManyAndReturnArgs>(args?: SelectSubset<T, DispositivoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Dispositivo.
     * @param {DispositivoDeleteArgs} args - Arguments to delete one Dispositivo.
     * @example
     * // Delete one Dispositivo
     * const Dispositivo = await prisma.dispositivo.delete({
     *   where: {
     *     // ... filter to delete one Dispositivo
     *   }
     * })
     * 
     */
    delete<T extends DispositivoDeleteArgs>(args: SelectSubset<T, DispositivoDeleteArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Dispositivo.
     * @param {DispositivoUpdateArgs} args - Arguments to update one Dispositivo.
     * @example
     * // Update one Dispositivo
     * const dispositivo = await prisma.dispositivo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DispositivoUpdateArgs>(args: SelectSubset<T, DispositivoUpdateArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Dispositivos.
     * @param {DispositivoDeleteManyArgs} args - Arguments to filter Dispositivos to delete.
     * @example
     * // Delete a few Dispositivos
     * const { count } = await prisma.dispositivo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DispositivoDeleteManyArgs>(args?: SelectSubset<T, DispositivoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Dispositivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Dispositivos
     * const dispositivo = await prisma.dispositivo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DispositivoUpdateManyArgs>(args: SelectSubset<T, DispositivoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Dispositivos and returns the data updated in the database.
     * @param {DispositivoUpdateManyAndReturnArgs} args - Arguments to update many Dispositivos.
     * @example
     * // Update many Dispositivos
     * const dispositivo = await prisma.dispositivo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Dispositivos and only return the `id`
     * const dispositivoWithIdOnly = await prisma.dispositivo.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DispositivoUpdateManyAndReturnArgs>(args: SelectSubset<T, DispositivoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Dispositivo.
     * @param {DispositivoUpsertArgs} args - Arguments to update or create a Dispositivo.
     * @example
     * // Update or create a Dispositivo
     * const dispositivo = await prisma.dispositivo.upsert({
     *   create: {
     *     // ... data to create a Dispositivo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Dispositivo we want to update
     *   }
     * })
     */
    upsert<T extends DispositivoUpsertArgs>(args: SelectSubset<T, DispositivoUpsertArgs<ExtArgs>>): Prisma__DispositivoClient<$Result.GetResult<Prisma.$DispositivoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Dispositivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoCountArgs} args - Arguments to filter Dispositivos to count.
     * @example
     * // Count the number of Dispositivos
     * const count = await prisma.dispositivo.count({
     *   where: {
     *     // ... the filter for the Dispositivos we want to count
     *   }
     * })
    **/
    count<T extends DispositivoCountArgs>(
      args?: Subset<T, DispositivoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DispositivoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Dispositivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DispositivoAggregateArgs>(args: Subset<T, DispositivoAggregateArgs>): Prisma.PrismaPromise<GetDispositivoAggregateType<T>>

    /**
     * Group by Dispositivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispositivoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DispositivoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DispositivoGroupByArgs['orderBy'] }
        : { orderBy?: DispositivoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DispositivoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDispositivoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Dispositivo model
   */
  readonly fields: DispositivoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Dispositivo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DispositivoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    registros<T extends Dispositivo$registrosArgs<ExtArgs> = {}>(args?: Subset<T, Dispositivo$registrosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegistroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Dispositivo model
   */
  interface DispositivoFieldRefs {
    readonly id: FieldRef<"Dispositivo", 'String'>
    readonly identificador: FieldRef<"Dispositivo", 'String'>
    readonly nombre: FieldRef<"Dispositivo", 'String'>
    readonly ultimaConexion: FieldRef<"Dispositivo", 'DateTime'>
    readonly usuarioId: FieldRef<"Dispositivo", 'String'>
    readonly createdAt: FieldRef<"Dispositivo", 'DateTime'>
    readonly updatedAt: FieldRef<"Dispositivo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Dispositivo findUnique
   */
  export type DispositivoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * Filter, which Dispositivo to fetch.
     */
    where: DispositivoWhereUniqueInput
  }

  /**
   * Dispositivo findUniqueOrThrow
   */
  export type DispositivoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * Filter, which Dispositivo to fetch.
     */
    where: DispositivoWhereUniqueInput
  }

  /**
   * Dispositivo findFirst
   */
  export type DispositivoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * Filter, which Dispositivo to fetch.
     */
    where?: DispositivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dispositivos to fetch.
     */
    orderBy?: DispositivoOrderByWithRelationInput | DispositivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Dispositivos.
     */
    cursor?: DispositivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dispositivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dispositivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Dispositivos.
     */
    distinct?: DispositivoScalarFieldEnum | DispositivoScalarFieldEnum[]
  }

  /**
   * Dispositivo findFirstOrThrow
   */
  export type DispositivoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * Filter, which Dispositivo to fetch.
     */
    where?: DispositivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dispositivos to fetch.
     */
    orderBy?: DispositivoOrderByWithRelationInput | DispositivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Dispositivos.
     */
    cursor?: DispositivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dispositivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dispositivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Dispositivos.
     */
    distinct?: DispositivoScalarFieldEnum | DispositivoScalarFieldEnum[]
  }

  /**
   * Dispositivo findMany
   */
  export type DispositivoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * Filter, which Dispositivos to fetch.
     */
    where?: DispositivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dispositivos to fetch.
     */
    orderBy?: DispositivoOrderByWithRelationInput | DispositivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Dispositivos.
     */
    cursor?: DispositivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dispositivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dispositivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Dispositivos.
     */
    distinct?: DispositivoScalarFieldEnum | DispositivoScalarFieldEnum[]
  }

  /**
   * Dispositivo create
   */
  export type DispositivoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * The data needed to create a Dispositivo.
     */
    data: XOR<DispositivoCreateInput, DispositivoUncheckedCreateInput>
  }

  /**
   * Dispositivo createMany
   */
  export type DispositivoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Dispositivos.
     */
    data: DispositivoCreateManyInput | DispositivoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Dispositivo createManyAndReturn
   */
  export type DispositivoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * The data used to create many Dispositivos.
     */
    data: DispositivoCreateManyInput | DispositivoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Dispositivo update
   */
  export type DispositivoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * The data needed to update a Dispositivo.
     */
    data: XOR<DispositivoUpdateInput, DispositivoUncheckedUpdateInput>
    /**
     * Choose, which Dispositivo to update.
     */
    where: DispositivoWhereUniqueInput
  }

  /**
   * Dispositivo updateMany
   */
  export type DispositivoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Dispositivos.
     */
    data: XOR<DispositivoUpdateManyMutationInput, DispositivoUncheckedUpdateManyInput>
    /**
     * Filter which Dispositivos to update
     */
    where?: DispositivoWhereInput
    /**
     * Limit how many Dispositivos to update.
     */
    limit?: number
  }

  /**
   * Dispositivo updateManyAndReturn
   */
  export type DispositivoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * The data used to update Dispositivos.
     */
    data: XOR<DispositivoUpdateManyMutationInput, DispositivoUncheckedUpdateManyInput>
    /**
     * Filter which Dispositivos to update
     */
    where?: DispositivoWhereInput
    /**
     * Limit how many Dispositivos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Dispositivo upsert
   */
  export type DispositivoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * The filter to search for the Dispositivo to update in case it exists.
     */
    where: DispositivoWhereUniqueInput
    /**
     * In case the Dispositivo found by the `where` argument doesn't exist, create a new Dispositivo with this data.
     */
    create: XOR<DispositivoCreateInput, DispositivoUncheckedCreateInput>
    /**
     * In case the Dispositivo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DispositivoUpdateInput, DispositivoUncheckedUpdateInput>
  }

  /**
   * Dispositivo delete
   */
  export type DispositivoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
    /**
     * Filter which Dispositivo to delete.
     */
    where: DispositivoWhereUniqueInput
  }

  /**
   * Dispositivo deleteMany
   */
  export type DispositivoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Dispositivos to delete
     */
    where?: DispositivoWhereInput
    /**
     * Limit how many Dispositivos to delete.
     */
    limit?: number
  }

  /**
   * Dispositivo.registros
   */
  export type Dispositivo$registrosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Registro
     */
    select?: RegistroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Registro
     */
    omit?: RegistroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegistroInclude<ExtArgs> | null
    where?: RegistroWhereInput
    orderBy?: RegistroOrderByWithRelationInput | RegistroOrderByWithRelationInput[]
    cursor?: RegistroWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegistroScalarFieldEnum | RegistroScalarFieldEnum[]
  }

  /**
   * Dispositivo without action
   */
  export type DispositivoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispositivo
     */
    select?: DispositivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispositivo
     */
    omit?: DispositivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DispositivoInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UsuarioScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    apellido: 'apellido',
    correo: 'correo',
    password: 'password',
    telefono: 'telefono',
    rol: 'rol',
    activo: 'activo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const InspeccionScalarFieldEnum: {
    id: 'id',
    titulo: 'titulo',
    descripcion: 'descripcion',
    ubicacion: 'ubicacion',
    fechaProgramada: 'fechaProgramada',
    estado: 'estado',
    creadorId: 'creadorId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InspeccionScalarFieldEnum = (typeof InspeccionScalarFieldEnum)[keyof typeof InspeccionScalarFieldEnum]


  export const AsignacionScalarFieldEnum: {
    id: 'id',
    estado: 'estado',
    fechaAsignacion: 'fechaAsignacion',
    usuarioId: 'usuarioId',
    inspeccionId: 'inspeccionId'
  };

  export type AsignacionScalarFieldEnum = (typeof AsignacionScalarFieldEnum)[keyof typeof AsignacionScalarFieldEnum]


  export const RegistroScalarFieldEnum: {
    id: 'id',
    clientId: 'clientId',
    observaciones: 'observaciones',
    resultado: 'resultado',
    fechaRegistro: 'fechaRegistro',
    asignacionId: 'asignacionId',
    dispositivoId: 'dispositivoId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RegistroScalarFieldEnum = (typeof RegistroScalarFieldEnum)[keyof typeof RegistroScalarFieldEnum]


  export const FotografiaScalarFieldEnum: {
    id: 'id',
    url: 'url',
    nombre: 'nombre',
    tipoMime: 'tipoMime',
    tamano: 'tamano',
    registroId: 'registroId',
    createdAt: 'createdAt'
  };

  export type FotografiaScalarFieldEnum = (typeof FotografiaScalarFieldEnum)[keyof typeof FotografiaScalarFieldEnum]


  export const DispositivoScalarFieldEnum: {
    id: 'id',
    identificador: 'identificador',
    nombre: 'nombre',
    ultimaConexion: 'ultimaConexion',
    usuarioId: 'usuarioId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DispositivoScalarFieldEnum = (typeof DispositivoScalarFieldEnum)[keyof typeof DispositivoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'RolUsuario'
   */
  export type EnumRolUsuarioFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RolUsuario'>
    


  /**
   * Reference to a field of type 'RolUsuario[]'
   */
  export type ListEnumRolUsuarioFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RolUsuario[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'EstadoInspeccion'
   */
  export type EnumEstadoInspeccionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoInspeccion'>
    


  /**
   * Reference to a field of type 'EstadoInspeccion[]'
   */
  export type ListEnumEstadoInspeccionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoInspeccion[]'>
    


  /**
   * Reference to a field of type 'EstadoAsignacion'
   */
  export type EnumEstadoAsignacionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoAsignacion'>
    


  /**
   * Reference to a field of type 'EstadoAsignacion[]'
   */
  export type ListEnumEstadoAsignacionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EstadoAsignacion[]'>
    


  /**
   * Reference to a field of type 'ResultadoInspeccion'
   */
  export type EnumResultadoInspeccionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultadoInspeccion'>
    


  /**
   * Reference to a field of type 'ResultadoInspeccion[]'
   */
  export type ListEnumResultadoInspeccionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultadoInspeccion[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: UuidFilter<"Usuario"> | string
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    correo?: StringFilter<"Usuario"> | string
    password?: StringFilter<"Usuario"> | string
    telefono?: StringNullableFilter<"Usuario"> | string | null
    rol?: EnumRolUsuarioFilter<"Usuario"> | $Enums.RolUsuario
    activo?: BoolFilter<"Usuario"> | boolean
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
    inspeccionesCreadas?: InspeccionListRelationFilter
    asignaciones?: AsignacionListRelationFilter
    dispositivos?: DispositivoListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    correo?: SortOrder
    password?: SortOrder
    telefono?: SortOrderInput | SortOrder
    rol?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inspeccionesCreadas?: InspeccionOrderByRelationAggregateInput
    asignaciones?: AsignacionOrderByRelationAggregateInput
    dispositivos?: DispositivoOrderByRelationAggregateInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    correo?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    password?: StringFilter<"Usuario"> | string
    telefono?: StringNullableFilter<"Usuario"> | string | null
    rol?: EnumRolUsuarioFilter<"Usuario"> | $Enums.RolUsuario
    activo?: BoolFilter<"Usuario"> | boolean
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
    inspeccionesCreadas?: InspeccionListRelationFilter
    asignaciones?: AsignacionListRelationFilter
    dispositivos?: DispositivoListRelationFilter
  }, "id" | "correo">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    correo?: SortOrder
    password?: SortOrder
    telefono?: SortOrderInput | SortOrder
    rol?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Usuario"> | string
    nombre?: StringWithAggregatesFilter<"Usuario"> | string
    apellido?: StringWithAggregatesFilter<"Usuario"> | string
    correo?: StringWithAggregatesFilter<"Usuario"> | string
    password?: StringWithAggregatesFilter<"Usuario"> | string
    telefono?: StringNullableWithAggregatesFilter<"Usuario"> | string | null
    rol?: EnumRolUsuarioWithAggregatesFilter<"Usuario"> | $Enums.RolUsuario
    activo?: BoolWithAggregatesFilter<"Usuario"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
  }

  export type InspeccionWhereInput = {
    AND?: InspeccionWhereInput | InspeccionWhereInput[]
    OR?: InspeccionWhereInput[]
    NOT?: InspeccionWhereInput | InspeccionWhereInput[]
    id?: UuidFilter<"Inspeccion"> | string
    titulo?: StringFilter<"Inspeccion"> | string
    descripcion?: StringNullableFilter<"Inspeccion"> | string | null
    ubicacion?: StringFilter<"Inspeccion"> | string
    fechaProgramada?: DateTimeNullableFilter<"Inspeccion"> | Date | string | null
    estado?: EnumEstadoInspeccionFilter<"Inspeccion"> | $Enums.EstadoInspeccion
    creadorId?: UuidFilter<"Inspeccion"> | string
    createdAt?: DateTimeFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeFilter<"Inspeccion"> | Date | string
    creador?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    asignaciones?: AsignacionListRelationFilter
  }

  export type InspeccionOrderByWithRelationInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    ubicacion?: SortOrder
    fechaProgramada?: SortOrderInput | SortOrder
    estado?: SortOrder
    creadorId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    creador?: UsuarioOrderByWithRelationInput
    asignaciones?: AsignacionOrderByRelationAggregateInput
  }

  export type InspeccionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InspeccionWhereInput | InspeccionWhereInput[]
    OR?: InspeccionWhereInput[]
    NOT?: InspeccionWhereInput | InspeccionWhereInput[]
    titulo?: StringFilter<"Inspeccion"> | string
    descripcion?: StringNullableFilter<"Inspeccion"> | string | null
    ubicacion?: StringFilter<"Inspeccion"> | string
    fechaProgramada?: DateTimeNullableFilter<"Inspeccion"> | Date | string | null
    estado?: EnumEstadoInspeccionFilter<"Inspeccion"> | $Enums.EstadoInspeccion
    creadorId?: UuidFilter<"Inspeccion"> | string
    createdAt?: DateTimeFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeFilter<"Inspeccion"> | Date | string
    creador?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    asignaciones?: AsignacionListRelationFilter
  }, "id">

  export type InspeccionOrderByWithAggregationInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    ubicacion?: SortOrder
    fechaProgramada?: SortOrderInput | SortOrder
    estado?: SortOrder
    creadorId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InspeccionCountOrderByAggregateInput
    _max?: InspeccionMaxOrderByAggregateInput
    _min?: InspeccionMinOrderByAggregateInput
  }

  export type InspeccionScalarWhereWithAggregatesInput = {
    AND?: InspeccionScalarWhereWithAggregatesInput | InspeccionScalarWhereWithAggregatesInput[]
    OR?: InspeccionScalarWhereWithAggregatesInput[]
    NOT?: InspeccionScalarWhereWithAggregatesInput | InspeccionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Inspeccion"> | string
    titulo?: StringWithAggregatesFilter<"Inspeccion"> | string
    descripcion?: StringNullableWithAggregatesFilter<"Inspeccion"> | string | null
    ubicacion?: StringWithAggregatesFilter<"Inspeccion"> | string
    fechaProgramada?: DateTimeNullableWithAggregatesFilter<"Inspeccion"> | Date | string | null
    estado?: EnumEstadoInspeccionWithAggregatesFilter<"Inspeccion"> | $Enums.EstadoInspeccion
    creadorId?: UuidWithAggregatesFilter<"Inspeccion"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Inspeccion"> | Date | string
  }

  export type AsignacionWhereInput = {
    AND?: AsignacionWhereInput | AsignacionWhereInput[]
    OR?: AsignacionWhereInput[]
    NOT?: AsignacionWhereInput | AsignacionWhereInput[]
    id?: UuidFilter<"Asignacion"> | string
    estado?: EnumEstadoAsignacionFilter<"Asignacion"> | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFilter<"Asignacion"> | Date | string
    usuarioId?: UuidFilter<"Asignacion"> | string
    inspeccionId?: UuidFilter<"Asignacion"> | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    inspeccion?: XOR<InspeccionScalarRelationFilter, InspeccionWhereInput>
    registros?: RegistroListRelationFilter
  }

  export type AsignacionOrderByWithRelationInput = {
    id?: SortOrder
    estado?: SortOrder
    fechaAsignacion?: SortOrder
    usuarioId?: SortOrder
    inspeccionId?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    inspeccion?: InspeccionOrderByWithRelationInput
    registros?: RegistroOrderByRelationAggregateInput
  }

  export type AsignacionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    usuarioId_inspeccionId?: AsignacionUsuarioIdInspeccionIdCompoundUniqueInput
    AND?: AsignacionWhereInput | AsignacionWhereInput[]
    OR?: AsignacionWhereInput[]
    NOT?: AsignacionWhereInput | AsignacionWhereInput[]
    estado?: EnumEstadoAsignacionFilter<"Asignacion"> | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFilter<"Asignacion"> | Date | string
    usuarioId?: UuidFilter<"Asignacion"> | string
    inspeccionId?: UuidFilter<"Asignacion"> | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    inspeccion?: XOR<InspeccionScalarRelationFilter, InspeccionWhereInput>
    registros?: RegistroListRelationFilter
  }, "id" | "usuarioId_inspeccionId">

  export type AsignacionOrderByWithAggregationInput = {
    id?: SortOrder
    estado?: SortOrder
    fechaAsignacion?: SortOrder
    usuarioId?: SortOrder
    inspeccionId?: SortOrder
    _count?: AsignacionCountOrderByAggregateInput
    _max?: AsignacionMaxOrderByAggregateInput
    _min?: AsignacionMinOrderByAggregateInput
  }

  export type AsignacionScalarWhereWithAggregatesInput = {
    AND?: AsignacionScalarWhereWithAggregatesInput | AsignacionScalarWhereWithAggregatesInput[]
    OR?: AsignacionScalarWhereWithAggregatesInput[]
    NOT?: AsignacionScalarWhereWithAggregatesInput | AsignacionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Asignacion"> | string
    estado?: EnumEstadoAsignacionWithAggregatesFilter<"Asignacion"> | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeWithAggregatesFilter<"Asignacion"> | Date | string
    usuarioId?: UuidWithAggregatesFilter<"Asignacion"> | string
    inspeccionId?: UuidWithAggregatesFilter<"Asignacion"> | string
  }

  export type RegistroWhereInput = {
    AND?: RegistroWhereInput | RegistroWhereInput[]
    OR?: RegistroWhereInput[]
    NOT?: RegistroWhereInput | RegistroWhereInput[]
    id?: UuidFilter<"Registro"> | string
    clientId?: UuidFilter<"Registro"> | string
    observaciones?: StringNullableFilter<"Registro"> | string | null
    resultado?: EnumResultadoInspeccionFilter<"Registro"> | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFilter<"Registro"> | Date | string
    asignacionId?: UuidFilter<"Registro"> | string
    dispositivoId?: UuidNullableFilter<"Registro"> | string | null
    createdAt?: DateTimeFilter<"Registro"> | Date | string
    updatedAt?: DateTimeFilter<"Registro"> | Date | string
    asignacion?: XOR<AsignacionScalarRelationFilter, AsignacionWhereInput>
    dispositivo?: XOR<DispositivoNullableScalarRelationFilter, DispositivoWhereInput> | null
    fotografias?: FotografiaListRelationFilter
  }

  export type RegistroOrderByWithRelationInput = {
    id?: SortOrder
    clientId?: SortOrder
    observaciones?: SortOrderInput | SortOrder
    resultado?: SortOrder
    fechaRegistro?: SortOrder
    asignacionId?: SortOrder
    dispositivoId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    asignacion?: AsignacionOrderByWithRelationInput
    dispositivo?: DispositivoOrderByWithRelationInput
    fotografias?: FotografiaOrderByRelationAggregateInput
  }

  export type RegistroWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    clientId?: string
    AND?: RegistroWhereInput | RegistroWhereInput[]
    OR?: RegistroWhereInput[]
    NOT?: RegistroWhereInput | RegistroWhereInput[]
    observaciones?: StringNullableFilter<"Registro"> | string | null
    resultado?: EnumResultadoInspeccionFilter<"Registro"> | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFilter<"Registro"> | Date | string
    asignacionId?: UuidFilter<"Registro"> | string
    dispositivoId?: UuidNullableFilter<"Registro"> | string | null
    createdAt?: DateTimeFilter<"Registro"> | Date | string
    updatedAt?: DateTimeFilter<"Registro"> | Date | string
    asignacion?: XOR<AsignacionScalarRelationFilter, AsignacionWhereInput>
    dispositivo?: XOR<DispositivoNullableScalarRelationFilter, DispositivoWhereInput> | null
    fotografias?: FotografiaListRelationFilter
  }, "id" | "clientId">

  export type RegistroOrderByWithAggregationInput = {
    id?: SortOrder
    clientId?: SortOrder
    observaciones?: SortOrderInput | SortOrder
    resultado?: SortOrder
    fechaRegistro?: SortOrder
    asignacionId?: SortOrder
    dispositivoId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RegistroCountOrderByAggregateInput
    _max?: RegistroMaxOrderByAggregateInput
    _min?: RegistroMinOrderByAggregateInput
  }

  export type RegistroScalarWhereWithAggregatesInput = {
    AND?: RegistroScalarWhereWithAggregatesInput | RegistroScalarWhereWithAggregatesInput[]
    OR?: RegistroScalarWhereWithAggregatesInput[]
    NOT?: RegistroScalarWhereWithAggregatesInput | RegistroScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Registro"> | string
    clientId?: UuidWithAggregatesFilter<"Registro"> | string
    observaciones?: StringNullableWithAggregatesFilter<"Registro"> | string | null
    resultado?: EnumResultadoInspeccionWithAggregatesFilter<"Registro"> | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeWithAggregatesFilter<"Registro"> | Date | string
    asignacionId?: UuidWithAggregatesFilter<"Registro"> | string
    dispositivoId?: UuidNullableWithAggregatesFilter<"Registro"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Registro"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Registro"> | Date | string
  }

  export type FotografiaWhereInput = {
    AND?: FotografiaWhereInput | FotografiaWhereInput[]
    OR?: FotografiaWhereInput[]
    NOT?: FotografiaWhereInput | FotografiaWhereInput[]
    id?: UuidFilter<"Fotografia"> | string
    url?: StringFilter<"Fotografia"> | string
    nombre?: StringNullableFilter<"Fotografia"> | string | null
    tipoMime?: StringNullableFilter<"Fotografia"> | string | null
    tamano?: IntNullableFilter<"Fotografia"> | number | null
    registroId?: UuidFilter<"Fotografia"> | string
    createdAt?: DateTimeFilter<"Fotografia"> | Date | string
    registro?: XOR<RegistroScalarRelationFilter, RegistroWhereInput>
  }

  export type FotografiaOrderByWithRelationInput = {
    id?: SortOrder
    url?: SortOrder
    nombre?: SortOrderInput | SortOrder
    tipoMime?: SortOrderInput | SortOrder
    tamano?: SortOrderInput | SortOrder
    registroId?: SortOrder
    createdAt?: SortOrder
    registro?: RegistroOrderByWithRelationInput
  }

  export type FotografiaWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FotografiaWhereInput | FotografiaWhereInput[]
    OR?: FotografiaWhereInput[]
    NOT?: FotografiaWhereInput | FotografiaWhereInput[]
    url?: StringFilter<"Fotografia"> | string
    nombre?: StringNullableFilter<"Fotografia"> | string | null
    tipoMime?: StringNullableFilter<"Fotografia"> | string | null
    tamano?: IntNullableFilter<"Fotografia"> | number | null
    registroId?: UuidFilter<"Fotografia"> | string
    createdAt?: DateTimeFilter<"Fotografia"> | Date | string
    registro?: XOR<RegistroScalarRelationFilter, RegistroWhereInput>
  }, "id">

  export type FotografiaOrderByWithAggregationInput = {
    id?: SortOrder
    url?: SortOrder
    nombre?: SortOrderInput | SortOrder
    tipoMime?: SortOrderInput | SortOrder
    tamano?: SortOrderInput | SortOrder
    registroId?: SortOrder
    createdAt?: SortOrder
    _count?: FotografiaCountOrderByAggregateInput
    _avg?: FotografiaAvgOrderByAggregateInput
    _max?: FotografiaMaxOrderByAggregateInput
    _min?: FotografiaMinOrderByAggregateInput
    _sum?: FotografiaSumOrderByAggregateInput
  }

  export type FotografiaScalarWhereWithAggregatesInput = {
    AND?: FotografiaScalarWhereWithAggregatesInput | FotografiaScalarWhereWithAggregatesInput[]
    OR?: FotografiaScalarWhereWithAggregatesInput[]
    NOT?: FotografiaScalarWhereWithAggregatesInput | FotografiaScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Fotografia"> | string
    url?: StringWithAggregatesFilter<"Fotografia"> | string
    nombre?: StringNullableWithAggregatesFilter<"Fotografia"> | string | null
    tipoMime?: StringNullableWithAggregatesFilter<"Fotografia"> | string | null
    tamano?: IntNullableWithAggregatesFilter<"Fotografia"> | number | null
    registroId?: UuidWithAggregatesFilter<"Fotografia"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Fotografia"> | Date | string
  }

  export type DispositivoWhereInput = {
    AND?: DispositivoWhereInput | DispositivoWhereInput[]
    OR?: DispositivoWhereInput[]
    NOT?: DispositivoWhereInput | DispositivoWhereInput[]
    id?: UuidFilter<"Dispositivo"> | string
    identificador?: StringFilter<"Dispositivo"> | string
    nombre?: StringNullableFilter<"Dispositivo"> | string | null
    ultimaConexion?: DateTimeNullableFilter<"Dispositivo"> | Date | string | null
    usuarioId?: UuidFilter<"Dispositivo"> | string
    createdAt?: DateTimeFilter<"Dispositivo"> | Date | string
    updatedAt?: DateTimeFilter<"Dispositivo"> | Date | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    registros?: RegistroListRelationFilter
  }

  export type DispositivoOrderByWithRelationInput = {
    id?: SortOrder
    identificador?: SortOrder
    nombre?: SortOrderInput | SortOrder
    ultimaConexion?: SortOrderInput | SortOrder
    usuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    registros?: RegistroOrderByRelationAggregateInput
  }

  export type DispositivoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    identificador?: string
    AND?: DispositivoWhereInput | DispositivoWhereInput[]
    OR?: DispositivoWhereInput[]
    NOT?: DispositivoWhereInput | DispositivoWhereInput[]
    nombre?: StringNullableFilter<"Dispositivo"> | string | null
    ultimaConexion?: DateTimeNullableFilter<"Dispositivo"> | Date | string | null
    usuarioId?: UuidFilter<"Dispositivo"> | string
    createdAt?: DateTimeFilter<"Dispositivo"> | Date | string
    updatedAt?: DateTimeFilter<"Dispositivo"> | Date | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    registros?: RegistroListRelationFilter
  }, "id" | "identificador">

  export type DispositivoOrderByWithAggregationInput = {
    id?: SortOrder
    identificador?: SortOrder
    nombre?: SortOrderInput | SortOrder
    ultimaConexion?: SortOrderInput | SortOrder
    usuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DispositivoCountOrderByAggregateInput
    _max?: DispositivoMaxOrderByAggregateInput
    _min?: DispositivoMinOrderByAggregateInput
  }

  export type DispositivoScalarWhereWithAggregatesInput = {
    AND?: DispositivoScalarWhereWithAggregatesInput | DispositivoScalarWhereWithAggregatesInput[]
    OR?: DispositivoScalarWhereWithAggregatesInput[]
    NOT?: DispositivoScalarWhereWithAggregatesInput | DispositivoScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Dispositivo"> | string
    identificador?: StringWithAggregatesFilter<"Dispositivo"> | string
    nombre?: StringNullableWithAggregatesFilter<"Dispositivo"> | string | null
    ultimaConexion?: DateTimeNullableWithAggregatesFilter<"Dispositivo"> | Date | string | null
    usuarioId?: UuidWithAggregatesFilter<"Dispositivo"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Dispositivo"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Dispositivo"> | Date | string
  }

  export type UsuarioCreateInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    inspeccionesCreadas?: InspeccionCreateNestedManyWithoutCreadorInput
    asignaciones?: AsignacionCreateNestedManyWithoutUsuarioInput
    dispositivos?: DispositivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    inspeccionesCreadas?: InspeccionUncheckedCreateNestedManyWithoutCreadorInput
    asignaciones?: AsignacionUncheckedCreateNestedManyWithoutUsuarioInput
    dispositivos?: DispositivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionesCreadas?: InspeccionUpdateManyWithoutCreadorNestedInput
    asignaciones?: AsignacionUpdateManyWithoutUsuarioNestedInput
    dispositivos?: DispositivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionesCreadas?: InspeccionUncheckedUpdateManyWithoutCreadorNestedInput
    asignaciones?: AsignacionUncheckedUpdateManyWithoutUsuarioNestedInput
    dispositivos?: DispositivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UsuarioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InspeccionCreateInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    createdAt?: Date | string
    updatedAt?: Date | string
    creador: UsuarioCreateNestedOneWithoutInspeccionesCreadasInput
    asignaciones?: AsignacionCreateNestedManyWithoutInspeccionInput
  }

  export type InspeccionUncheckedCreateInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    creadorId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    asignaciones?: AsignacionUncheckedCreateNestedManyWithoutInspeccionInput
  }

  export type InspeccionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creador?: UsuarioUpdateOneRequiredWithoutInspeccionesCreadasNestedInput
    asignaciones?: AsignacionUpdateManyWithoutInspeccionNestedInput
  }

  export type InspeccionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    creadorId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignaciones?: AsignacionUncheckedUpdateManyWithoutInspeccionNestedInput
  }

  export type InspeccionCreateManyInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    creadorId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InspeccionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InspeccionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    creadorId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AsignacionCreateInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuario: UsuarioCreateNestedOneWithoutAsignacionesInput
    inspeccion: InspeccionCreateNestedOneWithoutAsignacionesInput
    registros?: RegistroCreateNestedManyWithoutAsignacionInput
  }

  export type AsignacionUncheckedCreateInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuarioId: string
    inspeccionId: string
    registros?: RegistroUncheckedCreateNestedManyWithoutAsignacionInput
  }

  export type AsignacionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutAsignacionesNestedInput
    inspeccion?: InspeccionUpdateOneRequiredWithoutAsignacionesNestedInput
    registros?: RegistroUpdateManyWithoutAsignacionNestedInput
  }

  export type AsignacionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    inspeccionId?: StringFieldUpdateOperationsInput | string
    registros?: RegistroUncheckedUpdateManyWithoutAsignacionNestedInput
  }

  export type AsignacionCreateManyInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuarioId: string
    inspeccionId: string
  }

  export type AsignacionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AsignacionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    inspeccionId?: StringFieldUpdateOperationsInput | string
  }

  export type RegistroCreateInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    asignacion: AsignacionCreateNestedOneWithoutRegistrosInput
    dispositivo?: DispositivoCreateNestedOneWithoutRegistrosInput
    fotografias?: FotografiaCreateNestedManyWithoutRegistroInput
  }

  export type RegistroUncheckedCreateInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    asignacionId: string
    dispositivoId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    fotografias?: FotografiaUncheckedCreateNestedManyWithoutRegistroInput
  }

  export type RegistroUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacion?: AsignacionUpdateOneRequiredWithoutRegistrosNestedInput
    dispositivo?: DispositivoUpdateOneWithoutRegistrosNestedInput
    fotografias?: FotografiaUpdateManyWithoutRegistroNestedInput
  }

  export type RegistroUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacionId?: StringFieldUpdateOperationsInput | string
    dispositivoId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fotografias?: FotografiaUncheckedUpdateManyWithoutRegistroNestedInput
  }

  export type RegistroCreateManyInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    asignacionId: string
    dispositivoId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RegistroUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegistroUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacionId?: StringFieldUpdateOperationsInput | string
    dispositivoId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaCreateInput = {
    id?: string
    url: string
    nombre?: string | null
    tipoMime?: string | null
    tamano?: number | null
    createdAt?: Date | string
    registro: RegistroCreateNestedOneWithoutFotografiasInput
  }

  export type FotografiaUncheckedCreateInput = {
    id?: string
    url: string
    nombre?: string | null
    tipoMime?: string | null
    tamano?: number | null
    registroId: string
    createdAt?: Date | string
  }

  export type FotografiaUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registro?: RegistroUpdateOneRequiredWithoutFotografiasNestedInput
  }

  export type FotografiaUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    registroId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaCreateManyInput = {
    id?: string
    url: string
    nombre?: string | null
    tipoMime?: string | null
    tamano?: number | null
    registroId: string
    createdAt?: Date | string
  }

  export type FotografiaUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    registroId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DispositivoCreateInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    usuario: UsuarioCreateNestedOneWithoutDispositivosInput
    registros?: RegistroCreateNestedManyWithoutDispositivoInput
  }

  export type DispositivoUncheckedCreateInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    usuarioId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    registros?: RegistroUncheckedCreateNestedManyWithoutDispositivoInput
  }

  export type DispositivoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutDispositivosNestedInput
    registros?: RegistroUpdateManyWithoutDispositivoNestedInput
  }

  export type DispositivoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarioId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registros?: RegistroUncheckedUpdateManyWithoutDispositivoNestedInput
  }

  export type DispositivoCreateManyInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    usuarioId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DispositivoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DispositivoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarioId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumRolUsuarioFilter<$PrismaModel = never> = {
    equals?: $Enums.RolUsuario | EnumRolUsuarioFieldRefInput<$PrismaModel>
    in?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    notIn?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    not?: NestedEnumRolUsuarioFilter<$PrismaModel> | $Enums.RolUsuario
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type InspeccionListRelationFilter = {
    every?: InspeccionWhereInput
    some?: InspeccionWhereInput
    none?: InspeccionWhereInput
  }

  export type AsignacionListRelationFilter = {
    every?: AsignacionWhereInput
    some?: AsignacionWhereInput
    none?: AsignacionWhereInput
  }

  export type DispositivoListRelationFilter = {
    every?: DispositivoWhereInput
    some?: DispositivoWhereInput
    none?: DispositivoWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type InspeccionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AsignacionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DispositivoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    correo?: SortOrder
    password?: SortOrder
    telefono?: SortOrder
    rol?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    correo?: SortOrder
    password?: SortOrder
    telefono?: SortOrder
    rol?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    correo?: SortOrder
    password?: SortOrder
    telefono?: SortOrder
    rol?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumRolUsuarioWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RolUsuario | EnumRolUsuarioFieldRefInput<$PrismaModel>
    in?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    notIn?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    not?: NestedEnumRolUsuarioWithAggregatesFilter<$PrismaModel> | $Enums.RolUsuario
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRolUsuarioFilter<$PrismaModel>
    _max?: NestedEnumRolUsuarioFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumEstadoInspeccionFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoInspeccion | EnumEstadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoInspeccionFilter<$PrismaModel> | $Enums.EstadoInspeccion
  }

  export type UsuarioScalarRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type InspeccionCountOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrder
    ubicacion?: SortOrder
    fechaProgramada?: SortOrder
    estado?: SortOrder
    creadorId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InspeccionMaxOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrder
    ubicacion?: SortOrder
    fechaProgramada?: SortOrder
    estado?: SortOrder
    creadorId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InspeccionMinOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrder
    ubicacion?: SortOrder
    fechaProgramada?: SortOrder
    estado?: SortOrder
    creadorId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumEstadoInspeccionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoInspeccion | EnumEstadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoInspeccionWithAggregatesFilter<$PrismaModel> | $Enums.EstadoInspeccion
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEstadoInspeccionFilter<$PrismaModel>
    _max?: NestedEnumEstadoInspeccionFilter<$PrismaModel>
  }

  export type EnumEstadoAsignacionFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoAsignacion | EnumEstadoAsignacionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoAsignacionFilter<$PrismaModel> | $Enums.EstadoAsignacion
  }

  export type InspeccionScalarRelationFilter = {
    is?: InspeccionWhereInput
    isNot?: InspeccionWhereInput
  }

  export type RegistroListRelationFilter = {
    every?: RegistroWhereInput
    some?: RegistroWhereInput
    none?: RegistroWhereInput
  }

  export type RegistroOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AsignacionUsuarioIdInspeccionIdCompoundUniqueInput = {
    usuarioId: string
    inspeccionId: string
  }

  export type AsignacionCountOrderByAggregateInput = {
    id?: SortOrder
    estado?: SortOrder
    fechaAsignacion?: SortOrder
    usuarioId?: SortOrder
    inspeccionId?: SortOrder
  }

  export type AsignacionMaxOrderByAggregateInput = {
    id?: SortOrder
    estado?: SortOrder
    fechaAsignacion?: SortOrder
    usuarioId?: SortOrder
    inspeccionId?: SortOrder
  }

  export type AsignacionMinOrderByAggregateInput = {
    id?: SortOrder
    estado?: SortOrder
    fechaAsignacion?: SortOrder
    usuarioId?: SortOrder
    inspeccionId?: SortOrder
  }

  export type EnumEstadoAsignacionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoAsignacion | EnumEstadoAsignacionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoAsignacionWithAggregatesFilter<$PrismaModel> | $Enums.EstadoAsignacion
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEstadoAsignacionFilter<$PrismaModel>
    _max?: NestedEnumEstadoAsignacionFilter<$PrismaModel>
  }

  export type EnumResultadoInspeccionFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultadoInspeccion | EnumResultadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumResultadoInspeccionFilter<$PrismaModel> | $Enums.ResultadoInspeccion
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type AsignacionScalarRelationFilter = {
    is?: AsignacionWhereInput
    isNot?: AsignacionWhereInput
  }

  export type DispositivoNullableScalarRelationFilter = {
    is?: DispositivoWhereInput | null
    isNot?: DispositivoWhereInput | null
  }

  export type FotografiaListRelationFilter = {
    every?: FotografiaWhereInput
    some?: FotografiaWhereInput
    none?: FotografiaWhereInput
  }

  export type FotografiaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RegistroCountOrderByAggregateInput = {
    id?: SortOrder
    clientId?: SortOrder
    observaciones?: SortOrder
    resultado?: SortOrder
    fechaRegistro?: SortOrder
    asignacionId?: SortOrder
    dispositivoId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RegistroMaxOrderByAggregateInput = {
    id?: SortOrder
    clientId?: SortOrder
    observaciones?: SortOrder
    resultado?: SortOrder
    fechaRegistro?: SortOrder
    asignacionId?: SortOrder
    dispositivoId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RegistroMinOrderByAggregateInput = {
    id?: SortOrder
    clientId?: SortOrder
    observaciones?: SortOrder
    resultado?: SortOrder
    fechaRegistro?: SortOrder
    asignacionId?: SortOrder
    dispositivoId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumResultadoInspeccionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultadoInspeccion | EnumResultadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumResultadoInspeccionWithAggregatesFilter<$PrismaModel> | $Enums.ResultadoInspeccion
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResultadoInspeccionFilter<$PrismaModel>
    _max?: NestedEnumResultadoInspeccionFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type RegistroScalarRelationFilter = {
    is?: RegistroWhereInput
    isNot?: RegistroWhereInput
  }

  export type FotografiaCountOrderByAggregateInput = {
    id?: SortOrder
    url?: SortOrder
    nombre?: SortOrder
    tipoMime?: SortOrder
    tamano?: SortOrder
    registroId?: SortOrder
    createdAt?: SortOrder
  }

  export type FotografiaAvgOrderByAggregateInput = {
    tamano?: SortOrder
  }

  export type FotografiaMaxOrderByAggregateInput = {
    id?: SortOrder
    url?: SortOrder
    nombre?: SortOrder
    tipoMime?: SortOrder
    tamano?: SortOrder
    registroId?: SortOrder
    createdAt?: SortOrder
  }

  export type FotografiaMinOrderByAggregateInput = {
    id?: SortOrder
    url?: SortOrder
    nombre?: SortOrder
    tipoMime?: SortOrder
    tamano?: SortOrder
    registroId?: SortOrder
    createdAt?: SortOrder
  }

  export type FotografiaSumOrderByAggregateInput = {
    tamano?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DispositivoCountOrderByAggregateInput = {
    id?: SortOrder
    identificador?: SortOrder
    nombre?: SortOrder
    ultimaConexion?: SortOrder
    usuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DispositivoMaxOrderByAggregateInput = {
    id?: SortOrder
    identificador?: SortOrder
    nombre?: SortOrder
    ultimaConexion?: SortOrder
    usuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DispositivoMinOrderByAggregateInput = {
    id?: SortOrder
    identificador?: SortOrder
    nombre?: SortOrder
    ultimaConexion?: SortOrder
    usuarioId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InspeccionCreateNestedManyWithoutCreadorInput = {
    create?: XOR<InspeccionCreateWithoutCreadorInput, InspeccionUncheckedCreateWithoutCreadorInput> | InspeccionCreateWithoutCreadorInput[] | InspeccionUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutCreadorInput | InspeccionCreateOrConnectWithoutCreadorInput[]
    createMany?: InspeccionCreateManyCreadorInputEnvelope
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
  }

  export type AsignacionCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<AsignacionCreateWithoutUsuarioInput, AsignacionUncheckedCreateWithoutUsuarioInput> | AsignacionCreateWithoutUsuarioInput[] | AsignacionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutUsuarioInput | AsignacionCreateOrConnectWithoutUsuarioInput[]
    createMany?: AsignacionCreateManyUsuarioInputEnvelope
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
  }

  export type DispositivoCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<DispositivoCreateWithoutUsuarioInput, DispositivoUncheckedCreateWithoutUsuarioInput> | DispositivoCreateWithoutUsuarioInput[] | DispositivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: DispositivoCreateOrConnectWithoutUsuarioInput | DispositivoCreateOrConnectWithoutUsuarioInput[]
    createMany?: DispositivoCreateManyUsuarioInputEnvelope
    connect?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
  }

  export type InspeccionUncheckedCreateNestedManyWithoutCreadorInput = {
    create?: XOR<InspeccionCreateWithoutCreadorInput, InspeccionUncheckedCreateWithoutCreadorInput> | InspeccionCreateWithoutCreadorInput[] | InspeccionUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutCreadorInput | InspeccionCreateOrConnectWithoutCreadorInput[]
    createMany?: InspeccionCreateManyCreadorInputEnvelope
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
  }

  export type AsignacionUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<AsignacionCreateWithoutUsuarioInput, AsignacionUncheckedCreateWithoutUsuarioInput> | AsignacionCreateWithoutUsuarioInput[] | AsignacionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutUsuarioInput | AsignacionCreateOrConnectWithoutUsuarioInput[]
    createMany?: AsignacionCreateManyUsuarioInputEnvelope
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
  }

  export type DispositivoUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<DispositivoCreateWithoutUsuarioInput, DispositivoUncheckedCreateWithoutUsuarioInput> | DispositivoCreateWithoutUsuarioInput[] | DispositivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: DispositivoCreateOrConnectWithoutUsuarioInput | DispositivoCreateOrConnectWithoutUsuarioInput[]
    createMany?: DispositivoCreateManyUsuarioInputEnvelope
    connect?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumRolUsuarioFieldUpdateOperationsInput = {
    set?: $Enums.RolUsuario
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type InspeccionUpdateManyWithoutCreadorNestedInput = {
    create?: XOR<InspeccionCreateWithoutCreadorInput, InspeccionUncheckedCreateWithoutCreadorInput> | InspeccionCreateWithoutCreadorInput[] | InspeccionUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutCreadorInput | InspeccionCreateOrConnectWithoutCreadorInput[]
    upsert?: InspeccionUpsertWithWhereUniqueWithoutCreadorInput | InspeccionUpsertWithWhereUniqueWithoutCreadorInput[]
    createMany?: InspeccionCreateManyCreadorInputEnvelope
    set?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    disconnect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    delete?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    update?: InspeccionUpdateWithWhereUniqueWithoutCreadorInput | InspeccionUpdateWithWhereUniqueWithoutCreadorInput[]
    updateMany?: InspeccionUpdateManyWithWhereWithoutCreadorInput | InspeccionUpdateManyWithWhereWithoutCreadorInput[]
    deleteMany?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
  }

  export type AsignacionUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<AsignacionCreateWithoutUsuarioInput, AsignacionUncheckedCreateWithoutUsuarioInput> | AsignacionCreateWithoutUsuarioInput[] | AsignacionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutUsuarioInput | AsignacionCreateOrConnectWithoutUsuarioInput[]
    upsert?: AsignacionUpsertWithWhereUniqueWithoutUsuarioInput | AsignacionUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: AsignacionCreateManyUsuarioInputEnvelope
    set?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    disconnect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    delete?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    update?: AsignacionUpdateWithWhereUniqueWithoutUsuarioInput | AsignacionUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: AsignacionUpdateManyWithWhereWithoutUsuarioInput | AsignacionUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: AsignacionScalarWhereInput | AsignacionScalarWhereInput[]
  }

  export type DispositivoUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<DispositivoCreateWithoutUsuarioInput, DispositivoUncheckedCreateWithoutUsuarioInput> | DispositivoCreateWithoutUsuarioInput[] | DispositivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: DispositivoCreateOrConnectWithoutUsuarioInput | DispositivoCreateOrConnectWithoutUsuarioInput[]
    upsert?: DispositivoUpsertWithWhereUniqueWithoutUsuarioInput | DispositivoUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: DispositivoCreateManyUsuarioInputEnvelope
    set?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    disconnect?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    delete?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    connect?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    update?: DispositivoUpdateWithWhereUniqueWithoutUsuarioInput | DispositivoUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: DispositivoUpdateManyWithWhereWithoutUsuarioInput | DispositivoUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: DispositivoScalarWhereInput | DispositivoScalarWhereInput[]
  }

  export type InspeccionUncheckedUpdateManyWithoutCreadorNestedInput = {
    create?: XOR<InspeccionCreateWithoutCreadorInput, InspeccionUncheckedCreateWithoutCreadorInput> | InspeccionCreateWithoutCreadorInput[] | InspeccionUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutCreadorInput | InspeccionCreateOrConnectWithoutCreadorInput[]
    upsert?: InspeccionUpsertWithWhereUniqueWithoutCreadorInput | InspeccionUpsertWithWhereUniqueWithoutCreadorInput[]
    createMany?: InspeccionCreateManyCreadorInputEnvelope
    set?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    disconnect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    delete?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    update?: InspeccionUpdateWithWhereUniqueWithoutCreadorInput | InspeccionUpdateWithWhereUniqueWithoutCreadorInput[]
    updateMany?: InspeccionUpdateManyWithWhereWithoutCreadorInput | InspeccionUpdateManyWithWhereWithoutCreadorInput[]
    deleteMany?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
  }

  export type AsignacionUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<AsignacionCreateWithoutUsuarioInput, AsignacionUncheckedCreateWithoutUsuarioInput> | AsignacionCreateWithoutUsuarioInput[] | AsignacionUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutUsuarioInput | AsignacionCreateOrConnectWithoutUsuarioInput[]
    upsert?: AsignacionUpsertWithWhereUniqueWithoutUsuarioInput | AsignacionUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: AsignacionCreateManyUsuarioInputEnvelope
    set?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    disconnect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    delete?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    update?: AsignacionUpdateWithWhereUniqueWithoutUsuarioInput | AsignacionUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: AsignacionUpdateManyWithWhereWithoutUsuarioInput | AsignacionUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: AsignacionScalarWhereInput | AsignacionScalarWhereInput[]
  }

  export type DispositivoUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<DispositivoCreateWithoutUsuarioInput, DispositivoUncheckedCreateWithoutUsuarioInput> | DispositivoCreateWithoutUsuarioInput[] | DispositivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: DispositivoCreateOrConnectWithoutUsuarioInput | DispositivoCreateOrConnectWithoutUsuarioInput[]
    upsert?: DispositivoUpsertWithWhereUniqueWithoutUsuarioInput | DispositivoUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: DispositivoCreateManyUsuarioInputEnvelope
    set?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    disconnect?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    delete?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    connect?: DispositivoWhereUniqueInput | DispositivoWhereUniqueInput[]
    update?: DispositivoUpdateWithWhereUniqueWithoutUsuarioInput | DispositivoUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: DispositivoUpdateManyWithWhereWithoutUsuarioInput | DispositivoUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: DispositivoScalarWhereInput | DispositivoScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutInspeccionesCreadasInput = {
    create?: XOR<UsuarioCreateWithoutInspeccionesCreadasInput, UsuarioUncheckedCreateWithoutInspeccionesCreadasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutInspeccionesCreadasInput
    connect?: UsuarioWhereUniqueInput
  }

  export type AsignacionCreateNestedManyWithoutInspeccionInput = {
    create?: XOR<AsignacionCreateWithoutInspeccionInput, AsignacionUncheckedCreateWithoutInspeccionInput> | AsignacionCreateWithoutInspeccionInput[] | AsignacionUncheckedCreateWithoutInspeccionInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutInspeccionInput | AsignacionCreateOrConnectWithoutInspeccionInput[]
    createMany?: AsignacionCreateManyInspeccionInputEnvelope
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
  }

  export type AsignacionUncheckedCreateNestedManyWithoutInspeccionInput = {
    create?: XOR<AsignacionCreateWithoutInspeccionInput, AsignacionUncheckedCreateWithoutInspeccionInput> | AsignacionCreateWithoutInspeccionInput[] | AsignacionUncheckedCreateWithoutInspeccionInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutInspeccionInput | AsignacionCreateOrConnectWithoutInspeccionInput[]
    createMany?: AsignacionCreateManyInspeccionInputEnvelope
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumEstadoInspeccionFieldUpdateOperationsInput = {
    set?: $Enums.EstadoInspeccion
  }

  export type UsuarioUpdateOneRequiredWithoutInspeccionesCreadasNestedInput = {
    create?: XOR<UsuarioCreateWithoutInspeccionesCreadasInput, UsuarioUncheckedCreateWithoutInspeccionesCreadasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutInspeccionesCreadasInput
    upsert?: UsuarioUpsertWithoutInspeccionesCreadasInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutInspeccionesCreadasInput, UsuarioUpdateWithoutInspeccionesCreadasInput>, UsuarioUncheckedUpdateWithoutInspeccionesCreadasInput>
  }

  export type AsignacionUpdateManyWithoutInspeccionNestedInput = {
    create?: XOR<AsignacionCreateWithoutInspeccionInput, AsignacionUncheckedCreateWithoutInspeccionInput> | AsignacionCreateWithoutInspeccionInput[] | AsignacionUncheckedCreateWithoutInspeccionInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutInspeccionInput | AsignacionCreateOrConnectWithoutInspeccionInput[]
    upsert?: AsignacionUpsertWithWhereUniqueWithoutInspeccionInput | AsignacionUpsertWithWhereUniqueWithoutInspeccionInput[]
    createMany?: AsignacionCreateManyInspeccionInputEnvelope
    set?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    disconnect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    delete?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    update?: AsignacionUpdateWithWhereUniqueWithoutInspeccionInput | AsignacionUpdateWithWhereUniqueWithoutInspeccionInput[]
    updateMany?: AsignacionUpdateManyWithWhereWithoutInspeccionInput | AsignacionUpdateManyWithWhereWithoutInspeccionInput[]
    deleteMany?: AsignacionScalarWhereInput | AsignacionScalarWhereInput[]
  }

  export type AsignacionUncheckedUpdateManyWithoutInspeccionNestedInput = {
    create?: XOR<AsignacionCreateWithoutInspeccionInput, AsignacionUncheckedCreateWithoutInspeccionInput> | AsignacionCreateWithoutInspeccionInput[] | AsignacionUncheckedCreateWithoutInspeccionInput[]
    connectOrCreate?: AsignacionCreateOrConnectWithoutInspeccionInput | AsignacionCreateOrConnectWithoutInspeccionInput[]
    upsert?: AsignacionUpsertWithWhereUniqueWithoutInspeccionInput | AsignacionUpsertWithWhereUniqueWithoutInspeccionInput[]
    createMany?: AsignacionCreateManyInspeccionInputEnvelope
    set?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    disconnect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    delete?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    connect?: AsignacionWhereUniqueInput | AsignacionWhereUniqueInput[]
    update?: AsignacionUpdateWithWhereUniqueWithoutInspeccionInput | AsignacionUpdateWithWhereUniqueWithoutInspeccionInput[]
    updateMany?: AsignacionUpdateManyWithWhereWithoutInspeccionInput | AsignacionUpdateManyWithWhereWithoutInspeccionInput[]
    deleteMany?: AsignacionScalarWhereInput | AsignacionScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutAsignacionesInput = {
    create?: XOR<UsuarioCreateWithoutAsignacionesInput, UsuarioUncheckedCreateWithoutAsignacionesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAsignacionesInput
    connect?: UsuarioWhereUniqueInput
  }

  export type InspeccionCreateNestedOneWithoutAsignacionesInput = {
    create?: XOR<InspeccionCreateWithoutAsignacionesInput, InspeccionUncheckedCreateWithoutAsignacionesInput>
    connectOrCreate?: InspeccionCreateOrConnectWithoutAsignacionesInput
    connect?: InspeccionWhereUniqueInput
  }

  export type RegistroCreateNestedManyWithoutAsignacionInput = {
    create?: XOR<RegistroCreateWithoutAsignacionInput, RegistroUncheckedCreateWithoutAsignacionInput> | RegistroCreateWithoutAsignacionInput[] | RegistroUncheckedCreateWithoutAsignacionInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutAsignacionInput | RegistroCreateOrConnectWithoutAsignacionInput[]
    createMany?: RegistroCreateManyAsignacionInputEnvelope
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
  }

  export type RegistroUncheckedCreateNestedManyWithoutAsignacionInput = {
    create?: XOR<RegistroCreateWithoutAsignacionInput, RegistroUncheckedCreateWithoutAsignacionInput> | RegistroCreateWithoutAsignacionInput[] | RegistroUncheckedCreateWithoutAsignacionInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutAsignacionInput | RegistroCreateOrConnectWithoutAsignacionInput[]
    createMany?: RegistroCreateManyAsignacionInputEnvelope
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
  }

  export type EnumEstadoAsignacionFieldUpdateOperationsInput = {
    set?: $Enums.EstadoAsignacion
  }

  export type UsuarioUpdateOneRequiredWithoutAsignacionesNestedInput = {
    create?: XOR<UsuarioCreateWithoutAsignacionesInput, UsuarioUncheckedCreateWithoutAsignacionesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAsignacionesInput
    upsert?: UsuarioUpsertWithoutAsignacionesInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutAsignacionesInput, UsuarioUpdateWithoutAsignacionesInput>, UsuarioUncheckedUpdateWithoutAsignacionesInput>
  }

  export type InspeccionUpdateOneRequiredWithoutAsignacionesNestedInput = {
    create?: XOR<InspeccionCreateWithoutAsignacionesInput, InspeccionUncheckedCreateWithoutAsignacionesInput>
    connectOrCreate?: InspeccionCreateOrConnectWithoutAsignacionesInput
    upsert?: InspeccionUpsertWithoutAsignacionesInput
    connect?: InspeccionWhereUniqueInput
    update?: XOR<XOR<InspeccionUpdateToOneWithWhereWithoutAsignacionesInput, InspeccionUpdateWithoutAsignacionesInput>, InspeccionUncheckedUpdateWithoutAsignacionesInput>
  }

  export type RegistroUpdateManyWithoutAsignacionNestedInput = {
    create?: XOR<RegistroCreateWithoutAsignacionInput, RegistroUncheckedCreateWithoutAsignacionInput> | RegistroCreateWithoutAsignacionInput[] | RegistroUncheckedCreateWithoutAsignacionInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutAsignacionInput | RegistroCreateOrConnectWithoutAsignacionInput[]
    upsert?: RegistroUpsertWithWhereUniqueWithoutAsignacionInput | RegistroUpsertWithWhereUniqueWithoutAsignacionInput[]
    createMany?: RegistroCreateManyAsignacionInputEnvelope
    set?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    disconnect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    delete?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    update?: RegistroUpdateWithWhereUniqueWithoutAsignacionInput | RegistroUpdateWithWhereUniqueWithoutAsignacionInput[]
    updateMany?: RegistroUpdateManyWithWhereWithoutAsignacionInput | RegistroUpdateManyWithWhereWithoutAsignacionInput[]
    deleteMany?: RegistroScalarWhereInput | RegistroScalarWhereInput[]
  }

  export type RegistroUncheckedUpdateManyWithoutAsignacionNestedInput = {
    create?: XOR<RegistroCreateWithoutAsignacionInput, RegistroUncheckedCreateWithoutAsignacionInput> | RegistroCreateWithoutAsignacionInput[] | RegistroUncheckedCreateWithoutAsignacionInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutAsignacionInput | RegistroCreateOrConnectWithoutAsignacionInput[]
    upsert?: RegistroUpsertWithWhereUniqueWithoutAsignacionInput | RegistroUpsertWithWhereUniqueWithoutAsignacionInput[]
    createMany?: RegistroCreateManyAsignacionInputEnvelope
    set?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    disconnect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    delete?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    update?: RegistroUpdateWithWhereUniqueWithoutAsignacionInput | RegistroUpdateWithWhereUniqueWithoutAsignacionInput[]
    updateMany?: RegistroUpdateManyWithWhereWithoutAsignacionInput | RegistroUpdateManyWithWhereWithoutAsignacionInput[]
    deleteMany?: RegistroScalarWhereInput | RegistroScalarWhereInput[]
  }

  export type AsignacionCreateNestedOneWithoutRegistrosInput = {
    create?: XOR<AsignacionCreateWithoutRegistrosInput, AsignacionUncheckedCreateWithoutRegistrosInput>
    connectOrCreate?: AsignacionCreateOrConnectWithoutRegistrosInput
    connect?: AsignacionWhereUniqueInput
  }

  export type DispositivoCreateNestedOneWithoutRegistrosInput = {
    create?: XOR<DispositivoCreateWithoutRegistrosInput, DispositivoUncheckedCreateWithoutRegistrosInput>
    connectOrCreate?: DispositivoCreateOrConnectWithoutRegistrosInput
    connect?: DispositivoWhereUniqueInput
  }

  export type FotografiaCreateNestedManyWithoutRegistroInput = {
    create?: XOR<FotografiaCreateWithoutRegistroInput, FotografiaUncheckedCreateWithoutRegistroInput> | FotografiaCreateWithoutRegistroInput[] | FotografiaUncheckedCreateWithoutRegistroInput[]
    connectOrCreate?: FotografiaCreateOrConnectWithoutRegistroInput | FotografiaCreateOrConnectWithoutRegistroInput[]
    createMany?: FotografiaCreateManyRegistroInputEnvelope
    connect?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
  }

  export type FotografiaUncheckedCreateNestedManyWithoutRegistroInput = {
    create?: XOR<FotografiaCreateWithoutRegistroInput, FotografiaUncheckedCreateWithoutRegistroInput> | FotografiaCreateWithoutRegistroInput[] | FotografiaUncheckedCreateWithoutRegistroInput[]
    connectOrCreate?: FotografiaCreateOrConnectWithoutRegistroInput | FotografiaCreateOrConnectWithoutRegistroInput[]
    createMany?: FotografiaCreateManyRegistroInputEnvelope
    connect?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
  }

  export type EnumResultadoInspeccionFieldUpdateOperationsInput = {
    set?: $Enums.ResultadoInspeccion
  }

  export type AsignacionUpdateOneRequiredWithoutRegistrosNestedInput = {
    create?: XOR<AsignacionCreateWithoutRegistrosInput, AsignacionUncheckedCreateWithoutRegistrosInput>
    connectOrCreate?: AsignacionCreateOrConnectWithoutRegistrosInput
    upsert?: AsignacionUpsertWithoutRegistrosInput
    connect?: AsignacionWhereUniqueInput
    update?: XOR<XOR<AsignacionUpdateToOneWithWhereWithoutRegistrosInput, AsignacionUpdateWithoutRegistrosInput>, AsignacionUncheckedUpdateWithoutRegistrosInput>
  }

  export type DispositivoUpdateOneWithoutRegistrosNestedInput = {
    create?: XOR<DispositivoCreateWithoutRegistrosInput, DispositivoUncheckedCreateWithoutRegistrosInput>
    connectOrCreate?: DispositivoCreateOrConnectWithoutRegistrosInput
    upsert?: DispositivoUpsertWithoutRegistrosInput
    disconnect?: DispositivoWhereInput | boolean
    delete?: DispositivoWhereInput | boolean
    connect?: DispositivoWhereUniqueInput
    update?: XOR<XOR<DispositivoUpdateToOneWithWhereWithoutRegistrosInput, DispositivoUpdateWithoutRegistrosInput>, DispositivoUncheckedUpdateWithoutRegistrosInput>
  }

  export type FotografiaUpdateManyWithoutRegistroNestedInput = {
    create?: XOR<FotografiaCreateWithoutRegistroInput, FotografiaUncheckedCreateWithoutRegistroInput> | FotografiaCreateWithoutRegistroInput[] | FotografiaUncheckedCreateWithoutRegistroInput[]
    connectOrCreate?: FotografiaCreateOrConnectWithoutRegistroInput | FotografiaCreateOrConnectWithoutRegistroInput[]
    upsert?: FotografiaUpsertWithWhereUniqueWithoutRegistroInput | FotografiaUpsertWithWhereUniqueWithoutRegistroInput[]
    createMany?: FotografiaCreateManyRegistroInputEnvelope
    set?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    disconnect?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    delete?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    connect?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    update?: FotografiaUpdateWithWhereUniqueWithoutRegistroInput | FotografiaUpdateWithWhereUniqueWithoutRegistroInput[]
    updateMany?: FotografiaUpdateManyWithWhereWithoutRegistroInput | FotografiaUpdateManyWithWhereWithoutRegistroInput[]
    deleteMany?: FotografiaScalarWhereInput | FotografiaScalarWhereInput[]
  }

  export type FotografiaUncheckedUpdateManyWithoutRegistroNestedInput = {
    create?: XOR<FotografiaCreateWithoutRegistroInput, FotografiaUncheckedCreateWithoutRegistroInput> | FotografiaCreateWithoutRegistroInput[] | FotografiaUncheckedCreateWithoutRegistroInput[]
    connectOrCreate?: FotografiaCreateOrConnectWithoutRegistroInput | FotografiaCreateOrConnectWithoutRegistroInput[]
    upsert?: FotografiaUpsertWithWhereUniqueWithoutRegistroInput | FotografiaUpsertWithWhereUniqueWithoutRegistroInput[]
    createMany?: FotografiaCreateManyRegistroInputEnvelope
    set?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    disconnect?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    delete?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    connect?: FotografiaWhereUniqueInput | FotografiaWhereUniqueInput[]
    update?: FotografiaUpdateWithWhereUniqueWithoutRegistroInput | FotografiaUpdateWithWhereUniqueWithoutRegistroInput[]
    updateMany?: FotografiaUpdateManyWithWhereWithoutRegistroInput | FotografiaUpdateManyWithWhereWithoutRegistroInput[]
    deleteMany?: FotografiaScalarWhereInput | FotografiaScalarWhereInput[]
  }

  export type RegistroCreateNestedOneWithoutFotografiasInput = {
    create?: XOR<RegistroCreateWithoutFotografiasInput, RegistroUncheckedCreateWithoutFotografiasInput>
    connectOrCreate?: RegistroCreateOrConnectWithoutFotografiasInput
    connect?: RegistroWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RegistroUpdateOneRequiredWithoutFotografiasNestedInput = {
    create?: XOR<RegistroCreateWithoutFotografiasInput, RegistroUncheckedCreateWithoutFotografiasInput>
    connectOrCreate?: RegistroCreateOrConnectWithoutFotografiasInput
    upsert?: RegistroUpsertWithoutFotografiasInput
    connect?: RegistroWhereUniqueInput
    update?: XOR<XOR<RegistroUpdateToOneWithWhereWithoutFotografiasInput, RegistroUpdateWithoutFotografiasInput>, RegistroUncheckedUpdateWithoutFotografiasInput>
  }

  export type UsuarioCreateNestedOneWithoutDispositivosInput = {
    create?: XOR<UsuarioCreateWithoutDispositivosInput, UsuarioUncheckedCreateWithoutDispositivosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutDispositivosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type RegistroCreateNestedManyWithoutDispositivoInput = {
    create?: XOR<RegistroCreateWithoutDispositivoInput, RegistroUncheckedCreateWithoutDispositivoInput> | RegistroCreateWithoutDispositivoInput[] | RegistroUncheckedCreateWithoutDispositivoInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutDispositivoInput | RegistroCreateOrConnectWithoutDispositivoInput[]
    createMany?: RegistroCreateManyDispositivoInputEnvelope
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
  }

  export type RegistroUncheckedCreateNestedManyWithoutDispositivoInput = {
    create?: XOR<RegistroCreateWithoutDispositivoInput, RegistroUncheckedCreateWithoutDispositivoInput> | RegistroCreateWithoutDispositivoInput[] | RegistroUncheckedCreateWithoutDispositivoInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutDispositivoInput | RegistroCreateOrConnectWithoutDispositivoInput[]
    createMany?: RegistroCreateManyDispositivoInputEnvelope
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
  }

  export type UsuarioUpdateOneRequiredWithoutDispositivosNestedInput = {
    create?: XOR<UsuarioCreateWithoutDispositivosInput, UsuarioUncheckedCreateWithoutDispositivosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutDispositivosInput
    upsert?: UsuarioUpsertWithoutDispositivosInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutDispositivosInput, UsuarioUpdateWithoutDispositivosInput>, UsuarioUncheckedUpdateWithoutDispositivosInput>
  }

  export type RegistroUpdateManyWithoutDispositivoNestedInput = {
    create?: XOR<RegistroCreateWithoutDispositivoInput, RegistroUncheckedCreateWithoutDispositivoInput> | RegistroCreateWithoutDispositivoInput[] | RegistroUncheckedCreateWithoutDispositivoInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutDispositivoInput | RegistroCreateOrConnectWithoutDispositivoInput[]
    upsert?: RegistroUpsertWithWhereUniqueWithoutDispositivoInput | RegistroUpsertWithWhereUniqueWithoutDispositivoInput[]
    createMany?: RegistroCreateManyDispositivoInputEnvelope
    set?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    disconnect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    delete?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    update?: RegistroUpdateWithWhereUniqueWithoutDispositivoInput | RegistroUpdateWithWhereUniqueWithoutDispositivoInput[]
    updateMany?: RegistroUpdateManyWithWhereWithoutDispositivoInput | RegistroUpdateManyWithWhereWithoutDispositivoInput[]
    deleteMany?: RegistroScalarWhereInput | RegistroScalarWhereInput[]
  }

  export type RegistroUncheckedUpdateManyWithoutDispositivoNestedInput = {
    create?: XOR<RegistroCreateWithoutDispositivoInput, RegistroUncheckedCreateWithoutDispositivoInput> | RegistroCreateWithoutDispositivoInput[] | RegistroUncheckedCreateWithoutDispositivoInput[]
    connectOrCreate?: RegistroCreateOrConnectWithoutDispositivoInput | RegistroCreateOrConnectWithoutDispositivoInput[]
    upsert?: RegistroUpsertWithWhereUniqueWithoutDispositivoInput | RegistroUpsertWithWhereUniqueWithoutDispositivoInput[]
    createMany?: RegistroCreateManyDispositivoInputEnvelope
    set?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    disconnect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    delete?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    connect?: RegistroWhereUniqueInput | RegistroWhereUniqueInput[]
    update?: RegistroUpdateWithWhereUniqueWithoutDispositivoInput | RegistroUpdateWithWhereUniqueWithoutDispositivoInput[]
    updateMany?: RegistroUpdateManyWithWhereWithoutDispositivoInput | RegistroUpdateManyWithWhereWithoutDispositivoInput[]
    deleteMany?: RegistroScalarWhereInput | RegistroScalarWhereInput[]
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumRolUsuarioFilter<$PrismaModel = never> = {
    equals?: $Enums.RolUsuario | EnumRolUsuarioFieldRefInput<$PrismaModel>
    in?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    notIn?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    not?: NestedEnumRolUsuarioFilter<$PrismaModel> | $Enums.RolUsuario
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumRolUsuarioWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RolUsuario | EnumRolUsuarioFieldRefInput<$PrismaModel>
    in?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    notIn?: $Enums.RolUsuario[] | ListEnumRolUsuarioFieldRefInput<$PrismaModel>
    not?: NestedEnumRolUsuarioWithAggregatesFilter<$PrismaModel> | $Enums.RolUsuario
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRolUsuarioFilter<$PrismaModel>
    _max?: NestedEnumRolUsuarioFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumEstadoInspeccionFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoInspeccion | EnumEstadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoInspeccionFilter<$PrismaModel> | $Enums.EstadoInspeccion
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumEstadoInspeccionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoInspeccion | EnumEstadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoInspeccion[] | ListEnumEstadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoInspeccionWithAggregatesFilter<$PrismaModel> | $Enums.EstadoInspeccion
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEstadoInspeccionFilter<$PrismaModel>
    _max?: NestedEnumEstadoInspeccionFilter<$PrismaModel>
  }

  export type NestedEnumEstadoAsignacionFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoAsignacion | EnumEstadoAsignacionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoAsignacionFilter<$PrismaModel> | $Enums.EstadoAsignacion
  }

  export type NestedEnumEstadoAsignacionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EstadoAsignacion | EnumEstadoAsignacionFieldRefInput<$PrismaModel>
    in?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EstadoAsignacion[] | ListEnumEstadoAsignacionFieldRefInput<$PrismaModel>
    not?: NestedEnumEstadoAsignacionWithAggregatesFilter<$PrismaModel> | $Enums.EstadoAsignacion
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEstadoAsignacionFilter<$PrismaModel>
    _max?: NestedEnumEstadoAsignacionFilter<$PrismaModel>
  }

  export type NestedEnumResultadoInspeccionFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultadoInspeccion | EnumResultadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumResultadoInspeccionFilter<$PrismaModel> | $Enums.ResultadoInspeccion
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumResultadoInspeccionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultadoInspeccion | EnumResultadoInspeccionFieldRefInput<$PrismaModel>
    in?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultadoInspeccion[] | ListEnumResultadoInspeccionFieldRefInput<$PrismaModel>
    not?: NestedEnumResultadoInspeccionWithAggregatesFilter<$PrismaModel> | $Enums.ResultadoInspeccion
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResultadoInspeccionFilter<$PrismaModel>
    _max?: NestedEnumResultadoInspeccionFilter<$PrismaModel>
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type InspeccionCreateWithoutCreadorInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    createdAt?: Date | string
    updatedAt?: Date | string
    asignaciones?: AsignacionCreateNestedManyWithoutInspeccionInput
  }

  export type InspeccionUncheckedCreateWithoutCreadorInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    createdAt?: Date | string
    updatedAt?: Date | string
    asignaciones?: AsignacionUncheckedCreateNestedManyWithoutInspeccionInput
  }

  export type InspeccionCreateOrConnectWithoutCreadorInput = {
    where: InspeccionWhereUniqueInput
    create: XOR<InspeccionCreateWithoutCreadorInput, InspeccionUncheckedCreateWithoutCreadorInput>
  }

  export type InspeccionCreateManyCreadorInputEnvelope = {
    data: InspeccionCreateManyCreadorInput | InspeccionCreateManyCreadorInput[]
    skipDuplicates?: boolean
  }

  export type AsignacionCreateWithoutUsuarioInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    inspeccion: InspeccionCreateNestedOneWithoutAsignacionesInput
    registros?: RegistroCreateNestedManyWithoutAsignacionInput
  }

  export type AsignacionUncheckedCreateWithoutUsuarioInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    inspeccionId: string
    registros?: RegistroUncheckedCreateNestedManyWithoutAsignacionInput
  }

  export type AsignacionCreateOrConnectWithoutUsuarioInput = {
    where: AsignacionWhereUniqueInput
    create: XOR<AsignacionCreateWithoutUsuarioInput, AsignacionUncheckedCreateWithoutUsuarioInput>
  }

  export type AsignacionCreateManyUsuarioInputEnvelope = {
    data: AsignacionCreateManyUsuarioInput | AsignacionCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type DispositivoCreateWithoutUsuarioInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    registros?: RegistroCreateNestedManyWithoutDispositivoInput
  }

  export type DispositivoUncheckedCreateWithoutUsuarioInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    registros?: RegistroUncheckedCreateNestedManyWithoutDispositivoInput
  }

  export type DispositivoCreateOrConnectWithoutUsuarioInput = {
    where: DispositivoWhereUniqueInput
    create: XOR<DispositivoCreateWithoutUsuarioInput, DispositivoUncheckedCreateWithoutUsuarioInput>
  }

  export type DispositivoCreateManyUsuarioInputEnvelope = {
    data: DispositivoCreateManyUsuarioInput | DispositivoCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type InspeccionUpsertWithWhereUniqueWithoutCreadorInput = {
    where: InspeccionWhereUniqueInput
    update: XOR<InspeccionUpdateWithoutCreadorInput, InspeccionUncheckedUpdateWithoutCreadorInput>
    create: XOR<InspeccionCreateWithoutCreadorInput, InspeccionUncheckedCreateWithoutCreadorInput>
  }

  export type InspeccionUpdateWithWhereUniqueWithoutCreadorInput = {
    where: InspeccionWhereUniqueInput
    data: XOR<InspeccionUpdateWithoutCreadorInput, InspeccionUncheckedUpdateWithoutCreadorInput>
  }

  export type InspeccionUpdateManyWithWhereWithoutCreadorInput = {
    where: InspeccionScalarWhereInput
    data: XOR<InspeccionUpdateManyMutationInput, InspeccionUncheckedUpdateManyWithoutCreadorInput>
  }

  export type InspeccionScalarWhereInput = {
    AND?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
    OR?: InspeccionScalarWhereInput[]
    NOT?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
    id?: UuidFilter<"Inspeccion"> | string
    titulo?: StringFilter<"Inspeccion"> | string
    descripcion?: StringNullableFilter<"Inspeccion"> | string | null
    ubicacion?: StringFilter<"Inspeccion"> | string
    fechaProgramada?: DateTimeNullableFilter<"Inspeccion"> | Date | string | null
    estado?: EnumEstadoInspeccionFilter<"Inspeccion"> | $Enums.EstadoInspeccion
    creadorId?: UuidFilter<"Inspeccion"> | string
    createdAt?: DateTimeFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeFilter<"Inspeccion"> | Date | string
  }

  export type AsignacionUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: AsignacionWhereUniqueInput
    update: XOR<AsignacionUpdateWithoutUsuarioInput, AsignacionUncheckedUpdateWithoutUsuarioInput>
    create: XOR<AsignacionCreateWithoutUsuarioInput, AsignacionUncheckedCreateWithoutUsuarioInput>
  }

  export type AsignacionUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: AsignacionWhereUniqueInput
    data: XOR<AsignacionUpdateWithoutUsuarioInput, AsignacionUncheckedUpdateWithoutUsuarioInput>
  }

  export type AsignacionUpdateManyWithWhereWithoutUsuarioInput = {
    where: AsignacionScalarWhereInput
    data: XOR<AsignacionUpdateManyMutationInput, AsignacionUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type AsignacionScalarWhereInput = {
    AND?: AsignacionScalarWhereInput | AsignacionScalarWhereInput[]
    OR?: AsignacionScalarWhereInput[]
    NOT?: AsignacionScalarWhereInput | AsignacionScalarWhereInput[]
    id?: UuidFilter<"Asignacion"> | string
    estado?: EnumEstadoAsignacionFilter<"Asignacion"> | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFilter<"Asignacion"> | Date | string
    usuarioId?: UuidFilter<"Asignacion"> | string
    inspeccionId?: UuidFilter<"Asignacion"> | string
  }

  export type DispositivoUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: DispositivoWhereUniqueInput
    update: XOR<DispositivoUpdateWithoutUsuarioInput, DispositivoUncheckedUpdateWithoutUsuarioInput>
    create: XOR<DispositivoCreateWithoutUsuarioInput, DispositivoUncheckedCreateWithoutUsuarioInput>
  }

  export type DispositivoUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: DispositivoWhereUniqueInput
    data: XOR<DispositivoUpdateWithoutUsuarioInput, DispositivoUncheckedUpdateWithoutUsuarioInput>
  }

  export type DispositivoUpdateManyWithWhereWithoutUsuarioInput = {
    where: DispositivoScalarWhereInput
    data: XOR<DispositivoUpdateManyMutationInput, DispositivoUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type DispositivoScalarWhereInput = {
    AND?: DispositivoScalarWhereInput | DispositivoScalarWhereInput[]
    OR?: DispositivoScalarWhereInput[]
    NOT?: DispositivoScalarWhereInput | DispositivoScalarWhereInput[]
    id?: UuidFilter<"Dispositivo"> | string
    identificador?: StringFilter<"Dispositivo"> | string
    nombre?: StringNullableFilter<"Dispositivo"> | string | null
    ultimaConexion?: DateTimeNullableFilter<"Dispositivo"> | Date | string | null
    usuarioId?: UuidFilter<"Dispositivo"> | string
    createdAt?: DateTimeFilter<"Dispositivo"> | Date | string
    updatedAt?: DateTimeFilter<"Dispositivo"> | Date | string
  }

  export type UsuarioCreateWithoutInspeccionesCreadasInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    asignaciones?: AsignacionCreateNestedManyWithoutUsuarioInput
    dispositivos?: DispositivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutInspeccionesCreadasInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    asignaciones?: AsignacionUncheckedCreateNestedManyWithoutUsuarioInput
    dispositivos?: DispositivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutInspeccionesCreadasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutInspeccionesCreadasInput, UsuarioUncheckedCreateWithoutInspeccionesCreadasInput>
  }

  export type AsignacionCreateWithoutInspeccionInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuario: UsuarioCreateNestedOneWithoutAsignacionesInput
    registros?: RegistroCreateNestedManyWithoutAsignacionInput
  }

  export type AsignacionUncheckedCreateWithoutInspeccionInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuarioId: string
    registros?: RegistroUncheckedCreateNestedManyWithoutAsignacionInput
  }

  export type AsignacionCreateOrConnectWithoutInspeccionInput = {
    where: AsignacionWhereUniqueInput
    create: XOR<AsignacionCreateWithoutInspeccionInput, AsignacionUncheckedCreateWithoutInspeccionInput>
  }

  export type AsignacionCreateManyInspeccionInputEnvelope = {
    data: AsignacionCreateManyInspeccionInput | AsignacionCreateManyInspeccionInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithoutInspeccionesCreadasInput = {
    update: XOR<UsuarioUpdateWithoutInspeccionesCreadasInput, UsuarioUncheckedUpdateWithoutInspeccionesCreadasInput>
    create: XOR<UsuarioCreateWithoutInspeccionesCreadasInput, UsuarioUncheckedCreateWithoutInspeccionesCreadasInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutInspeccionesCreadasInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutInspeccionesCreadasInput, UsuarioUncheckedUpdateWithoutInspeccionesCreadasInput>
  }

  export type UsuarioUpdateWithoutInspeccionesCreadasInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignaciones?: AsignacionUpdateManyWithoutUsuarioNestedInput
    dispositivos?: DispositivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutInspeccionesCreadasInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignaciones?: AsignacionUncheckedUpdateManyWithoutUsuarioNestedInput
    dispositivos?: DispositivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type AsignacionUpsertWithWhereUniqueWithoutInspeccionInput = {
    where: AsignacionWhereUniqueInput
    update: XOR<AsignacionUpdateWithoutInspeccionInput, AsignacionUncheckedUpdateWithoutInspeccionInput>
    create: XOR<AsignacionCreateWithoutInspeccionInput, AsignacionUncheckedCreateWithoutInspeccionInput>
  }

  export type AsignacionUpdateWithWhereUniqueWithoutInspeccionInput = {
    where: AsignacionWhereUniqueInput
    data: XOR<AsignacionUpdateWithoutInspeccionInput, AsignacionUncheckedUpdateWithoutInspeccionInput>
  }

  export type AsignacionUpdateManyWithWhereWithoutInspeccionInput = {
    where: AsignacionScalarWhereInput
    data: XOR<AsignacionUpdateManyMutationInput, AsignacionUncheckedUpdateManyWithoutInspeccionInput>
  }

  export type UsuarioCreateWithoutAsignacionesInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    inspeccionesCreadas?: InspeccionCreateNestedManyWithoutCreadorInput
    dispositivos?: DispositivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutAsignacionesInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    inspeccionesCreadas?: InspeccionUncheckedCreateNestedManyWithoutCreadorInput
    dispositivos?: DispositivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutAsignacionesInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutAsignacionesInput, UsuarioUncheckedCreateWithoutAsignacionesInput>
  }

  export type InspeccionCreateWithoutAsignacionesInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    createdAt?: Date | string
    updatedAt?: Date | string
    creador: UsuarioCreateNestedOneWithoutInspeccionesCreadasInput
  }

  export type InspeccionUncheckedCreateWithoutAsignacionesInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    creadorId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InspeccionCreateOrConnectWithoutAsignacionesInput = {
    where: InspeccionWhereUniqueInput
    create: XOR<InspeccionCreateWithoutAsignacionesInput, InspeccionUncheckedCreateWithoutAsignacionesInput>
  }

  export type RegistroCreateWithoutAsignacionInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    dispositivo?: DispositivoCreateNestedOneWithoutRegistrosInput
    fotografias?: FotografiaCreateNestedManyWithoutRegistroInput
  }

  export type RegistroUncheckedCreateWithoutAsignacionInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    dispositivoId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    fotografias?: FotografiaUncheckedCreateNestedManyWithoutRegistroInput
  }

  export type RegistroCreateOrConnectWithoutAsignacionInput = {
    where: RegistroWhereUniqueInput
    create: XOR<RegistroCreateWithoutAsignacionInput, RegistroUncheckedCreateWithoutAsignacionInput>
  }

  export type RegistroCreateManyAsignacionInputEnvelope = {
    data: RegistroCreateManyAsignacionInput | RegistroCreateManyAsignacionInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithoutAsignacionesInput = {
    update: XOR<UsuarioUpdateWithoutAsignacionesInput, UsuarioUncheckedUpdateWithoutAsignacionesInput>
    create: XOR<UsuarioCreateWithoutAsignacionesInput, UsuarioUncheckedCreateWithoutAsignacionesInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutAsignacionesInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutAsignacionesInput, UsuarioUncheckedUpdateWithoutAsignacionesInput>
  }

  export type UsuarioUpdateWithoutAsignacionesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionesCreadas?: InspeccionUpdateManyWithoutCreadorNestedInput
    dispositivos?: DispositivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutAsignacionesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionesCreadas?: InspeccionUncheckedUpdateManyWithoutCreadorNestedInput
    dispositivos?: DispositivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type InspeccionUpsertWithoutAsignacionesInput = {
    update: XOR<InspeccionUpdateWithoutAsignacionesInput, InspeccionUncheckedUpdateWithoutAsignacionesInput>
    create: XOR<InspeccionCreateWithoutAsignacionesInput, InspeccionUncheckedCreateWithoutAsignacionesInput>
    where?: InspeccionWhereInput
  }

  export type InspeccionUpdateToOneWithWhereWithoutAsignacionesInput = {
    where?: InspeccionWhereInput
    data: XOR<InspeccionUpdateWithoutAsignacionesInput, InspeccionUncheckedUpdateWithoutAsignacionesInput>
  }

  export type InspeccionUpdateWithoutAsignacionesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creador?: UsuarioUpdateOneRequiredWithoutInspeccionesCreadasNestedInput
  }

  export type InspeccionUncheckedUpdateWithoutAsignacionesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    creadorId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegistroUpsertWithWhereUniqueWithoutAsignacionInput = {
    where: RegistroWhereUniqueInput
    update: XOR<RegistroUpdateWithoutAsignacionInput, RegistroUncheckedUpdateWithoutAsignacionInput>
    create: XOR<RegistroCreateWithoutAsignacionInput, RegistroUncheckedCreateWithoutAsignacionInput>
  }

  export type RegistroUpdateWithWhereUniqueWithoutAsignacionInput = {
    where: RegistroWhereUniqueInput
    data: XOR<RegistroUpdateWithoutAsignacionInput, RegistroUncheckedUpdateWithoutAsignacionInput>
  }

  export type RegistroUpdateManyWithWhereWithoutAsignacionInput = {
    where: RegistroScalarWhereInput
    data: XOR<RegistroUpdateManyMutationInput, RegistroUncheckedUpdateManyWithoutAsignacionInput>
  }

  export type RegistroScalarWhereInput = {
    AND?: RegistroScalarWhereInput | RegistroScalarWhereInput[]
    OR?: RegistroScalarWhereInput[]
    NOT?: RegistroScalarWhereInput | RegistroScalarWhereInput[]
    id?: UuidFilter<"Registro"> | string
    clientId?: UuidFilter<"Registro"> | string
    observaciones?: StringNullableFilter<"Registro"> | string | null
    resultado?: EnumResultadoInspeccionFilter<"Registro"> | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFilter<"Registro"> | Date | string
    asignacionId?: UuidFilter<"Registro"> | string
    dispositivoId?: UuidNullableFilter<"Registro"> | string | null
    createdAt?: DateTimeFilter<"Registro"> | Date | string
    updatedAt?: DateTimeFilter<"Registro"> | Date | string
  }

  export type AsignacionCreateWithoutRegistrosInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuario: UsuarioCreateNestedOneWithoutAsignacionesInput
    inspeccion: InspeccionCreateNestedOneWithoutAsignacionesInput
  }

  export type AsignacionUncheckedCreateWithoutRegistrosInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuarioId: string
    inspeccionId: string
  }

  export type AsignacionCreateOrConnectWithoutRegistrosInput = {
    where: AsignacionWhereUniqueInput
    create: XOR<AsignacionCreateWithoutRegistrosInput, AsignacionUncheckedCreateWithoutRegistrosInput>
  }

  export type DispositivoCreateWithoutRegistrosInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    usuario: UsuarioCreateNestedOneWithoutDispositivosInput
  }

  export type DispositivoUncheckedCreateWithoutRegistrosInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    usuarioId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DispositivoCreateOrConnectWithoutRegistrosInput = {
    where: DispositivoWhereUniqueInput
    create: XOR<DispositivoCreateWithoutRegistrosInput, DispositivoUncheckedCreateWithoutRegistrosInput>
  }

  export type FotografiaCreateWithoutRegistroInput = {
    id?: string
    url: string
    nombre?: string | null
    tipoMime?: string | null
    tamano?: number | null
    createdAt?: Date | string
  }

  export type FotografiaUncheckedCreateWithoutRegistroInput = {
    id?: string
    url: string
    nombre?: string | null
    tipoMime?: string | null
    tamano?: number | null
    createdAt?: Date | string
  }

  export type FotografiaCreateOrConnectWithoutRegistroInput = {
    where: FotografiaWhereUniqueInput
    create: XOR<FotografiaCreateWithoutRegistroInput, FotografiaUncheckedCreateWithoutRegistroInput>
  }

  export type FotografiaCreateManyRegistroInputEnvelope = {
    data: FotografiaCreateManyRegistroInput | FotografiaCreateManyRegistroInput[]
    skipDuplicates?: boolean
  }

  export type AsignacionUpsertWithoutRegistrosInput = {
    update: XOR<AsignacionUpdateWithoutRegistrosInput, AsignacionUncheckedUpdateWithoutRegistrosInput>
    create: XOR<AsignacionCreateWithoutRegistrosInput, AsignacionUncheckedCreateWithoutRegistrosInput>
    where?: AsignacionWhereInput
  }

  export type AsignacionUpdateToOneWithWhereWithoutRegistrosInput = {
    where?: AsignacionWhereInput
    data: XOR<AsignacionUpdateWithoutRegistrosInput, AsignacionUncheckedUpdateWithoutRegistrosInput>
  }

  export type AsignacionUpdateWithoutRegistrosInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutAsignacionesNestedInput
    inspeccion?: InspeccionUpdateOneRequiredWithoutAsignacionesNestedInput
  }

  export type AsignacionUncheckedUpdateWithoutRegistrosInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    inspeccionId?: StringFieldUpdateOperationsInput | string
  }

  export type DispositivoUpsertWithoutRegistrosInput = {
    update: XOR<DispositivoUpdateWithoutRegistrosInput, DispositivoUncheckedUpdateWithoutRegistrosInput>
    create: XOR<DispositivoCreateWithoutRegistrosInput, DispositivoUncheckedCreateWithoutRegistrosInput>
    where?: DispositivoWhereInput
  }

  export type DispositivoUpdateToOneWithWhereWithoutRegistrosInput = {
    where?: DispositivoWhereInput
    data: XOR<DispositivoUpdateWithoutRegistrosInput, DispositivoUncheckedUpdateWithoutRegistrosInput>
  }

  export type DispositivoUpdateWithoutRegistrosInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutDispositivosNestedInput
  }

  export type DispositivoUncheckedUpdateWithoutRegistrosInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarioId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaUpsertWithWhereUniqueWithoutRegistroInput = {
    where: FotografiaWhereUniqueInput
    update: XOR<FotografiaUpdateWithoutRegistroInput, FotografiaUncheckedUpdateWithoutRegistroInput>
    create: XOR<FotografiaCreateWithoutRegistroInput, FotografiaUncheckedCreateWithoutRegistroInput>
  }

  export type FotografiaUpdateWithWhereUniqueWithoutRegistroInput = {
    where: FotografiaWhereUniqueInput
    data: XOR<FotografiaUpdateWithoutRegistroInput, FotografiaUncheckedUpdateWithoutRegistroInput>
  }

  export type FotografiaUpdateManyWithWhereWithoutRegistroInput = {
    where: FotografiaScalarWhereInput
    data: XOR<FotografiaUpdateManyMutationInput, FotografiaUncheckedUpdateManyWithoutRegistroInput>
  }

  export type FotografiaScalarWhereInput = {
    AND?: FotografiaScalarWhereInput | FotografiaScalarWhereInput[]
    OR?: FotografiaScalarWhereInput[]
    NOT?: FotografiaScalarWhereInput | FotografiaScalarWhereInput[]
    id?: UuidFilter<"Fotografia"> | string
    url?: StringFilter<"Fotografia"> | string
    nombre?: StringNullableFilter<"Fotografia"> | string | null
    tipoMime?: StringNullableFilter<"Fotografia"> | string | null
    tamano?: IntNullableFilter<"Fotografia"> | number | null
    registroId?: UuidFilter<"Fotografia"> | string
    createdAt?: DateTimeFilter<"Fotografia"> | Date | string
  }

  export type RegistroCreateWithoutFotografiasInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    asignacion: AsignacionCreateNestedOneWithoutRegistrosInput
    dispositivo?: DispositivoCreateNestedOneWithoutRegistrosInput
  }

  export type RegistroUncheckedCreateWithoutFotografiasInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    asignacionId: string
    dispositivoId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RegistroCreateOrConnectWithoutFotografiasInput = {
    where: RegistroWhereUniqueInput
    create: XOR<RegistroCreateWithoutFotografiasInput, RegistroUncheckedCreateWithoutFotografiasInput>
  }

  export type RegistroUpsertWithoutFotografiasInput = {
    update: XOR<RegistroUpdateWithoutFotografiasInput, RegistroUncheckedUpdateWithoutFotografiasInput>
    create: XOR<RegistroCreateWithoutFotografiasInput, RegistroUncheckedCreateWithoutFotografiasInput>
    where?: RegistroWhereInput
  }

  export type RegistroUpdateToOneWithWhereWithoutFotografiasInput = {
    where?: RegistroWhereInput
    data: XOR<RegistroUpdateWithoutFotografiasInput, RegistroUncheckedUpdateWithoutFotografiasInput>
  }

  export type RegistroUpdateWithoutFotografiasInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacion?: AsignacionUpdateOneRequiredWithoutRegistrosNestedInput
    dispositivo?: DispositivoUpdateOneWithoutRegistrosNestedInput
  }

  export type RegistroUncheckedUpdateWithoutFotografiasInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacionId?: StringFieldUpdateOperationsInput | string
    dispositivoId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioCreateWithoutDispositivosInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    inspeccionesCreadas?: InspeccionCreateNestedManyWithoutCreadorInput
    asignaciones?: AsignacionCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutDispositivosInput = {
    id?: string
    nombre: string
    apellido: string
    correo: string
    password: string
    telefono?: string | null
    rol?: $Enums.RolUsuario
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    inspeccionesCreadas?: InspeccionUncheckedCreateNestedManyWithoutCreadorInput
    asignaciones?: AsignacionUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutDispositivosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutDispositivosInput, UsuarioUncheckedCreateWithoutDispositivosInput>
  }

  export type RegistroCreateWithoutDispositivoInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    asignacion: AsignacionCreateNestedOneWithoutRegistrosInput
    fotografias?: FotografiaCreateNestedManyWithoutRegistroInput
  }

  export type RegistroUncheckedCreateWithoutDispositivoInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    asignacionId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fotografias?: FotografiaUncheckedCreateNestedManyWithoutRegistroInput
  }

  export type RegistroCreateOrConnectWithoutDispositivoInput = {
    where: RegistroWhereUniqueInput
    create: XOR<RegistroCreateWithoutDispositivoInput, RegistroUncheckedCreateWithoutDispositivoInput>
  }

  export type RegistroCreateManyDispositivoInputEnvelope = {
    data: RegistroCreateManyDispositivoInput | RegistroCreateManyDispositivoInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithoutDispositivosInput = {
    update: XOR<UsuarioUpdateWithoutDispositivosInput, UsuarioUncheckedUpdateWithoutDispositivosInput>
    create: XOR<UsuarioCreateWithoutDispositivosInput, UsuarioUncheckedCreateWithoutDispositivosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutDispositivosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutDispositivosInput, UsuarioUncheckedUpdateWithoutDispositivosInput>
  }

  export type UsuarioUpdateWithoutDispositivosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionesCreadas?: InspeccionUpdateManyWithoutCreadorNestedInput
    asignaciones?: AsignacionUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutDispositivosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    correo?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    rol?: EnumRolUsuarioFieldUpdateOperationsInput | $Enums.RolUsuario
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionesCreadas?: InspeccionUncheckedUpdateManyWithoutCreadorNestedInput
    asignaciones?: AsignacionUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type RegistroUpsertWithWhereUniqueWithoutDispositivoInput = {
    where: RegistroWhereUniqueInput
    update: XOR<RegistroUpdateWithoutDispositivoInput, RegistroUncheckedUpdateWithoutDispositivoInput>
    create: XOR<RegistroCreateWithoutDispositivoInput, RegistroUncheckedCreateWithoutDispositivoInput>
  }

  export type RegistroUpdateWithWhereUniqueWithoutDispositivoInput = {
    where: RegistroWhereUniqueInput
    data: XOR<RegistroUpdateWithoutDispositivoInput, RegistroUncheckedUpdateWithoutDispositivoInput>
  }

  export type RegistroUpdateManyWithWhereWithoutDispositivoInput = {
    where: RegistroScalarWhereInput
    data: XOR<RegistroUpdateManyMutationInput, RegistroUncheckedUpdateManyWithoutDispositivoInput>
  }

  export type InspeccionCreateManyCreadorInput = {
    id?: string
    titulo: string
    descripcion?: string | null
    ubicacion: string
    fechaProgramada?: Date | string | null
    estado?: $Enums.EstadoInspeccion
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AsignacionCreateManyUsuarioInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    inspeccionId: string
  }

  export type DispositivoCreateManyUsuarioInput = {
    id?: string
    identificador: string
    nombre?: string | null
    ultimaConexion?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InspeccionUpdateWithoutCreadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignaciones?: AsignacionUpdateManyWithoutInspeccionNestedInput
  }

  export type InspeccionUncheckedUpdateWithoutCreadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignaciones?: AsignacionUncheckedUpdateManyWithoutInspeccionNestedInput
  }

  export type InspeccionUncheckedUpdateManyWithoutCreadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    ubicacion?: StringFieldUpdateOperationsInput | string
    fechaProgramada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    estado?: EnumEstadoInspeccionFieldUpdateOperationsInput | $Enums.EstadoInspeccion
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AsignacionUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccion?: InspeccionUpdateOneRequiredWithoutAsignacionesNestedInput
    registros?: RegistroUpdateManyWithoutAsignacionNestedInput
  }

  export type AsignacionUncheckedUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionId?: StringFieldUpdateOperationsInput | string
    registros?: RegistroUncheckedUpdateManyWithoutAsignacionNestedInput
  }

  export type AsignacionUncheckedUpdateManyWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    inspeccionId?: StringFieldUpdateOperationsInput | string
  }

  export type DispositivoUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registros?: RegistroUpdateManyWithoutDispositivoNestedInput
  }

  export type DispositivoUncheckedUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registros?: RegistroUncheckedUpdateManyWithoutDispositivoNestedInput
  }

  export type DispositivoUncheckedUpdateManyWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    identificador?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    ultimaConexion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AsignacionCreateManyInspeccionInput = {
    id?: string
    estado?: $Enums.EstadoAsignacion
    fechaAsignacion?: Date | string
    usuarioId: string
  }

  export type AsignacionUpdateWithoutInspeccionInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutAsignacionesNestedInput
    registros?: RegistroUpdateManyWithoutAsignacionNestedInput
  }

  export type AsignacionUncheckedUpdateWithoutInspeccionInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarioId?: StringFieldUpdateOperationsInput | string
    registros?: RegistroUncheckedUpdateManyWithoutAsignacionNestedInput
  }

  export type AsignacionUncheckedUpdateManyWithoutInspeccionInput = {
    id?: StringFieldUpdateOperationsInput | string
    estado?: EnumEstadoAsignacionFieldUpdateOperationsInput | $Enums.EstadoAsignacion
    fechaAsignacion?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarioId?: StringFieldUpdateOperationsInput | string
  }

  export type RegistroCreateManyAsignacionInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    dispositivoId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RegistroUpdateWithoutAsignacionInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dispositivo?: DispositivoUpdateOneWithoutRegistrosNestedInput
    fotografias?: FotografiaUpdateManyWithoutRegistroNestedInput
  }

  export type RegistroUncheckedUpdateWithoutAsignacionInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dispositivoId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fotografias?: FotografiaUncheckedUpdateManyWithoutRegistroNestedInput
  }

  export type RegistroUncheckedUpdateManyWithoutAsignacionInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dispositivoId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaCreateManyRegistroInput = {
    id?: string
    url: string
    nombre?: string | null
    tipoMime?: string | null
    tamano?: number | null
    createdAt?: Date | string
  }

  export type FotografiaUpdateWithoutRegistroInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaUncheckedUpdateWithoutRegistroInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FotografiaUncheckedUpdateManyWithoutRegistroInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    nombre?: NullableStringFieldUpdateOperationsInput | string | null
    tipoMime?: NullableStringFieldUpdateOperationsInput | string | null
    tamano?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegistroCreateManyDispositivoInput = {
    id?: string
    clientId: string
    observaciones?: string | null
    resultado: $Enums.ResultadoInspeccion
    fechaRegistro?: Date | string
    asignacionId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RegistroUpdateWithoutDispositivoInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacion?: AsignacionUpdateOneRequiredWithoutRegistrosNestedInput
    fotografias?: FotografiaUpdateManyWithoutRegistroNestedInput
  }

  export type RegistroUncheckedUpdateWithoutDispositivoInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fotografias?: FotografiaUncheckedUpdateManyWithoutRegistroNestedInput
  }

  export type RegistroUncheckedUpdateManyWithoutDispositivoInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    resultado?: EnumResultadoInspeccionFieldUpdateOperationsInput | $Enums.ResultadoInspeccion
    fechaRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    asignacionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}