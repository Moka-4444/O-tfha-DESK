import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  endAt,
  getDoc,
  getDocs,
  limit as limitQuery,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  startAt,
  updateDoc,
  where,
  type DocumentData,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type Unsubscribe,
  type WhereFilterOp,
} from "firebase/firestore";
import { z } from "zod";

import { db } from "@/lib/firestore";

type WithSystemFields = {
  id?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

type CreateData<T> = Omit<T, "id" | "createdAt" | "updatedAt">;

export type FilterDescriptor<T> = {
  field: keyof CreateData<T> & string;
  op: WhereFilterOp;
  value: unknown;
};

export type PaginationArgs = {
  limit?: number;
  cursorId?: string;
  order?: "asc" | "desc";
};

export type CollectionService<T extends WithSystemFields> = {
  create(data: CreateData<T>): Promise<string>;
  get(id: string): Promise<T | null>;
  update(id: string, data: Partial<CreateData<T>>): Promise<void>;
  remove(id: string): Promise<void>;
  list(limit?: number): Promise<T[]>;
  paginate(args?: PaginationArgs): Promise<T[]>;
  listen(callback: (docs: T[]) => void, constraints?: QueryConstraint[]): Unsubscribe;
  search(term: string, opts?: { limit?: number; fields?: (keyof CreateData<T> & string)[] }): Promise<T[]>;
  filter(filters: FilterDescriptor<T>[], limit?: number): Promise<T[]>;
  collectionPath: string;
};

type FirestoreServiceOptions<T extends WithSystemFields> = {
  path: string;
  schema: z.ZodType<T>;
  createSchema: z.ZodType<CreateData<T>>;
  defaultOrderBy?: keyof CreateData<T> & string;
  defaultSearchFields?: (keyof CreateData<T> & string)[];
};

export const createFirestoreService = <T extends WithSystemFields>(
  options: FirestoreServiceOptions<T>
): CollectionService<T> => {
  const {
    path,
    schema,
    createSchema,
    defaultOrderBy = "createdAt" as keyof CreateData<T> & string,
    defaultSearchFields = [],
  } = options;

  const collectionRef = collection(db, path);
  const updateSchema = createSchema.partial();

  const docToModel = (snapshot: QueryDocumentSnapshot<DocumentData>) => {
    return schema.parse({
      id: snapshot.id,
      ...snapshot.data(),
    });
  };

  const create = async (data: CreateData<T>) => {
    const parsed = createSchema.parse(data);
    const docRef = await addDoc(collectionRef, {
      ...parsed,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  };

  const get = async (id: string) => {
    const snapshot = await getDoc(doc(collectionRef, id));
    if (!snapshot.exists()) {
      return null;
    }
    return schema.parse({
      id: snapshot.id,
      ...snapshot.data(),
    });
  };

  const update = async (id: string, data: Partial<CreateData<T>>) => {
    const parsed = updateSchema.parse(data);
    await updateDoc(doc(collectionRef, id), {
      ...parsed,
      updatedAt: serverTimestamp(),
    });
  };

  const remove = async (id: string) => {
    await deleteDoc(doc(collectionRef, id));
  };

  const list = async (limitCount = 20) => {
    const q = query(collectionRef, orderBy(defaultOrderBy, "desc"), limitQuery(limitCount));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(docToModel);
  };

  const paginate = async (args: PaginationArgs = {}) => {
    const { limit = 20, cursorId, order = "desc" } = args;
    const constraints: QueryConstraint[] = [orderBy(defaultOrderBy, order), limitQuery(limit)];

    if (cursorId) {
      const cursorDoc = await getDoc(doc(collectionRef, cursorId));
      if (cursorDoc.exists()) {
        constraints.splice(1, 0, startAfter(cursorDoc));
      }
    }

    const snapshot = await getDocs(query(collectionRef, ...constraints));
    return snapshot.docs.map(docToModel);
  };

  const listen = (
    callback: (docs: T[]) => void,
    constraints: QueryConstraint[] = [orderBy(defaultOrderBy, "desc"), limitQuery(50)]
  ) => {
    return onSnapshot(query(collectionRef, ...constraints), (snap) => {
      callback(snap.docs.map(docToModel));
    });
  };

  const search = async (
    term: string,
    opts: { limit?: number; fields?: (keyof CreateData<T> & string)[] } = {}
  ) => {
    const fields = opts.fields ?? defaultSearchFields;
    if (!fields.length || !term) {
      return [];
    }

    const limitValue = opts.limit ?? 10;
    const results = await Promise.all(
      fields.map(async (field) => {
        const q = query(
          collectionRef,
          orderBy(field),
          startAt(term),
          endAt(`${term}\uf8ff`),
          limitQuery(limitValue)
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map(docToModel);
      })
    );

    const unique = new Map<string, T>();
    results.flat().forEach((item) => {
      if (item.id) {
        unique.set(item.id, item);
      }
    });
    return Array.from(unique.values());
  };

  const filter = async (filters: FilterDescriptor<T>[], limitCount = 50) => {
    if (!filters.length) {
      return list(limitCount);
    }

    const constraints: QueryConstraint[] = filters.map((filterItem) =>
      where(filterItem.field, filterItem.op, filterItem.value)
    );
    constraints.push(limitQuery(limitCount));

    const snapshot = await getDocs(query(collectionRef, ...constraints));
    return snapshot.docs.map(docToModel);
  };

  return {
    create,
    get,
    update,
    remove,
    list,
    paginate,
    listen,
    search,
    filter,
    collectionPath: path,
  };
};

