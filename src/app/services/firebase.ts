import { inject, Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile } from '@angular/fire/auth';
import { Firestore, setDoc, doc, getDoc, updateDoc, collection, collectionData, query, addDoc, deleteDoc } from '@angular/fire/firestore';
import { Utils } from './utils';
import { User } from '../models/user';
import { uploadString, ref, getDownloadURL, deleteObject, getStorage } from '@angular/fire/storage';

@Injectable({
    providedIn: 'root',
})
export class Firebase {
    auth = inject(Auth);
    firestore = inject(Firestore)
    utils = inject(Utils);


    //Auth
    singIn(user: User) {
        return signInWithEmailAndPassword(this.auth, user.email, user.password);
    }

    signUp(user: User) {
        return createUserWithEmailAndPassword(this.auth, user.email, user.password);
    }

    updateUser(displayName: string) {
        const user = this.auth.currentUser;
        if (!user) throw new Error('No user logged in');
        return updateProfile(user, { displayName });
    }

    sendRecoveryEmail(email: string) {
        return sendPasswordResetEmail(this.auth, email);
    }

    signOut() {
        return this.auth.signOut();
        localStorage.removeItem('user');
        this.utils.routerLink('/login');
    }

    //database
    setDocument(path: string, data: any) {
        const docRef = doc(this.firestore, path);
        return setDoc(docRef, data);
    }

    async getDocument(path: string) {
        const docRef = doc(this.firestore, path);
        const docSnap = await getDoc(docRef);
        return docSnap.data();
    }

    getCollectionData(path: string, collectionQuery: any) {
        const ref = collection(this.firestore, path);
        return collectionData(query(ref, ...collectionQuery), { idField: 'id' });
    }

    updateDocument(path: string, data: any) {
        const docRef = doc(this.firestore, path);
        return updateDoc(docRef, data);
    }

    deleteDocument(path: string) {
        const docRef = doc(this.firestore, path);
        return deleteDoc(docRef);
    }

    addDocument(path: string, data: any) {
        const collectionRef = collection(this.firestore, path);
        return addDoc(collectionRef, data);
    }

    //storage
    uploadImage(path?: string, dataUrl?: string) {
        return uploadString(ref(getStorage(), path!), dataUrl!, 'data_url').then(() => {
            return getDownloadURL(ref(getStorage(), path!))
        });
    }

    async getFilePath(url: string) {
        return ref(getStorage(), url).fullPath;
    }

    deleteFile(path: string) {
        return deleteObject(ref(getStorage(), path));
    }

}
