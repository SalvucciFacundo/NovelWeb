import { Injectable, inject } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, signOut, user, User, createUserWithEmailAndPassword, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc, docData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private auth: Auth = inject(Auth);
    private firestore: Firestore = inject(Firestore);
    user$: Observable<User | null> = user(this.auth);

    constructor() { }

    async register(email: string, password: string, role: 'reader' | 'author' = 'reader') {
        const credential = await createUserWithEmailAndPassword(this.auth, email, password);
        await this.createUserData(credential.user, role);
        return credential;
    }

    async login(email: string, password: string) {
        return signInWithEmailAndPassword(this.auth, email, password);
    }

    async loginWithGoogle() {
        const credential = await signInWithPopup(this.auth, new GoogleAuthProvider());
        // Check if user exists, if not create data
        const userDoc = await getDoc(doc(this.firestore, 'users', credential.user.uid));
        if (!userDoc.exists()) {
            await this.createUserData(credential.user, 'reader'); // Default role for Google login
        }
        return credential;
    }

    logout() {
        return signOut(this.auth);
    }

    private async createUserData(user: User, role: 'reader' | 'author') {
        const userRef = doc(this.firestore, 'users', user.uid);
        const userData = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || user.email?.split('@')[0],
            photoURL: user.photoURL,
            role: role,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        return setDoc(userRef, userData, { merge: true });
    }

    getUserData(uid: string) {
        return docData(doc(this.firestore, 'users', uid));
    }
}
