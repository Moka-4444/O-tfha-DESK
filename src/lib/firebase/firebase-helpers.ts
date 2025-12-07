import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    startAfter,
    Timestamp,
    QueryConstraint,
    DocumentData,
    WhereFilterOp
} from 'firebase/firestore';
import { getFirebaseApp } from './app';

// Initialize Firestore
export const db = getFirestore(getFirebaseApp());

// Collection names
export const COLLECTIONS = {
    USERS: 'users',
    PRODUCTS: 'products',
    CATEGORIES: 'categories',
    CARTS: 'carts',
    ORDERS: 'orders',
    SUPPLIERS: 'suppliers',
    FARMERS: 'farmers',
    LOAN_REQUESTS: 'loanRequests',
    REVIEWS: 'reviews',
    NOTIFICATIONS: 'notifications',
    ANALYTICS: 'analytics',
} as const;

// Generic CRUD Operations
export async function createDocument<T extends DocumentData>(
    collectionName: string,
    data: T
) {
    try {
        const docRef = await addDoc(collection(db, collectionName), {
            ...data,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
        });
        return { id: docRef.id, ...data };
    } catch (error) {
        console.error(`Error creating document in ${collectionName}:`, error);
        throw error;
    }
}

export async function getDocument<T>(
    collectionName: string,
    documentId: string
): Promise<T | null> {
    try {
        const docRef = doc(db, collectionName, documentId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as T;
        }
        return null;
    } catch (error) {
        console.error(`Error getting document from ${collectionName}:`, error);
        throw error;
    }
}

export async function updateDocument<T extends DocumentData>(
    collectionName: string,
    documentId: string,
    data: Partial<T>
) {
    try {
        const docRef = doc(db, collectionName, documentId);
        await updateDoc(docRef, {
            ...data,
            updatedAt: Timestamp.now(),
        });
        return { id: documentId, ...data };
    } catch (error) {
        console.error(`Error updating document in ${collectionName}:`, error);
        throw error;
    }
}

export async function deleteDocument(
    collectionName: string,
    documentId: string
) {
    try {
        const docRef = doc(db, collectionName, documentId);
        await deleteDoc(docRef);
        return { success: true };
    } catch (error) {
        console.error(`Error deleting document from ${collectionName}:`, error);
        throw error;
    }
}

// Query builder
export interface QueryFilter {
    field: string;
    operator: WhereFilterOp;
    value: any;
}

export interface QueryOptions {
    filters?: QueryFilter[];
    orderByField?: string;
    orderDirection?: 'asc' | 'desc';
    limitCount?: number;
    startAfterDoc?: any;
}

export async function queryDocuments<T>(
    collectionName: string,
    options: QueryOptions = {}
): Promise<T[]> {
    try {
        const constraints: QueryConstraint[] = [];

        // Add filters
        if (options.filters) {
            options.filters.forEach(filter => {
                constraints.push(where(filter.field, filter.operator, filter.value));
            });
        }

        // Add ordering
        if (options.orderByField) {
            constraints.push(
                orderBy(options.orderByField, options.orderDirection || 'asc')
            );
        }

        // Add limit
        if (options.limitCount) {
            constraints.push(limit(options.limitCount));
        }

        // Add pagination
        if (options.startAfterDoc) {
            constraints.push(startAfter(options.startAfterDoc));
        }

        const q = query(collection(db, collectionName), ...constraints);
        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        })) as T[];
    } catch (error) {
        console.error(`Error querying documents from ${collectionName}:`, error);
        throw error;
    }
}

// Timestamp helpers
export function timestampToDate(timestamp: any): Date | null {
    if (!timestamp) return null;
    if (timestamp instanceof Timestamp) {
        return timestamp.toDate();
    }
    if (timestamp.seconds) {
        return new Timestamp(timestamp.seconds, timestamp.nanoseconds).toDate();
    }
    return null;
}

export function dateToTimestamp(date: Date): Timestamp {
    return Timestamp.fromDate(date);
}

// Subcollection helpers
export async function createSubDocument<T extends DocumentData>(
    parentCollection: string,
    parentId: string,
    subCollection: string,
    data: T
) {
    try {
        const subColRef = collection(db, parentCollection, parentId, subCollection);
        const docRef = await addDoc(subColRef, {
            ...data,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
        });
        return { id: docRef.id, ...data };
    } catch (error) {
        console.error(`Error creating subdocument:`, error);
        throw error;
    }
}

export async function getSubDocuments<T>(
    parentCollection: string,
    parentId: string,
    subCollection: string
): Promise<T[]> {
    try {
        const subColRef = collection(db, parentCollection, parentId, subCollection);
        const querySnapshot = await getDocs(subColRef);

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        })) as T[];
    } catch (error) {
        console.error(`Error getting subdocuments:`, error);
        throw error;
    }
}

export async function deleteSubDocument(
    parentCollection: string,
    parentId: string,
    subCollection: string,
    subDocId: string
) {
    try {
        const docRef = doc(db, parentCollection, parentId, subCollection, subDocId);
        await deleteDoc(docRef);
        return { success: true };
    } catch (error) {
        console.error(`Error deleting subdocument:`, error);
        throw error;
    }
}
