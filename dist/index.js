"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ======================
// 1. Base Class - User
// ======================
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    // Aggregation → user can have multiple notebooks
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }
    displayInfo() {
        console.log(`User Info:
    ID: ${this.id}
    Name: ${this.name}
    Email: ${this.email}
    Phone: ${this.phone}
    Age: ${this.age}`);
    }
    // Aggregation method
    addNotebook(notebook) {
        this.notebooks.push(notebook);
    }
}
// ======================
// 2. Inheritance - Admin
// ======================
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes(note) {
        console.log(`Admin is managing note: ${note.title}`);
    }
}
// ======================
// 3. Class - Note
// ======================
class Note {
    id;
    title;
    content;
    // Association → Note has author
    user;
    constructor(id, title, content, user) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.user = user;
    }
    preview() {
        return this.content.substring(0, 20) + "...";
    }
}
// ======================
// 4. Composition - Notebook & Notes
// ======================
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
    }
    removeNote(noteId) {
        this.notes = this.notes.filter(note => note.id !== noteId);
    }
    getNotes() {
        return this.notes;
    }
}
// ======================
// 7. Generics - Storage
// ======================
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter(i => i !== item);
    }
    getItems() {
        return this.items;
    }
}
// ======================
// Example Usage
// ======================
const user1 = new User(1, "Eyad", "eyad@mail.com", "123", "01000000000", 22);
const admin1 = new Admin(2, "Admin", "admin@mail.com", "admin123", "01111111111", 30);
const notebook1 = new NoteBook();
user1.addNotebook(notebook1); // Aggregation
const note1 = new Note(1, "First Note", "This is my first note content", user1);
notebook1.addNote(note1); // Composition
admin1.manageNotes(note1);
console.log(note1.preview());
user1.displayInfo();
