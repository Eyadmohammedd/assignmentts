
class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: string;
  private age: number;

  // method called displayInfo() that prints the user's information.
  
  // Aggregation → user can have multiple notebooks
  public notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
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

  public displayInfo(): void {
    console.log(`User Info:
    ID: ${this.id}
    Name: ${this.name}
    Email: ${this.email}
    Phone: ${this.phone}
    Age: ${this.age}`);
  }

  // Aggregation method
  addNotebook(notebook: NoteBook) {
    this.notebooks.push(notebook);
  }
}

// ======================
// 2. Inheritance - Admin
// ======================
class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  manageNotes(note: Note) {
    console.log(`Admin is managing note: ${note.title}`);
  }
}

// ======================
// 3. Class - Note
// ======================
class Note {
  public id: number;
  public title: string;
  public content: string;

  // Association → Note has author
  public user: User;

  constructor(id: number, title: string, content: string, user: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.user = user;
  }

  preview(): string {
    return this.content.substring(0, 20) + "...";
  }
}

// ======================
// 4. Composition - Notebook & Notes
// ======================
class NoteBook {
  private notes: Note[] = [];

  addNote(note: Note): void {
    this.notes.push(note);
  }

  removeNote(noteId: number): void {
    this.notes = this.notes.filter(note => note.id !== noteId);
  }

  getNotes(): Note[] {
    return this.notes;
  }
}

// ======================
// 7. Generics - Storage
// ======================
class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): void {
    this.items = this.items.filter(i => i !== item);
  }

  getItems(): T[] {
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