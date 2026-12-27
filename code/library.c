/* Library Management System
   Stores books in an array and saves them in books.txt */

#include <stdio.h>

struct Book {
    int id;
    int issued;        /* 0 = available, 1 = issued */
    char title[50];
};

struct Book books[100];
int total = 0;

/* Gives the position of a book, or -1 if the ID is not in the list */
int findBook(int id) {
    int i;
    for (i = 0; i < total; i++) {
        if (books[i].id == id) return i;
    }
    return -1;
}

void loadFile() {
    FILE *file = fopen("books.txt", "r");
    if (file == NULL) return;             /* first run: no file yet */
    while (total < 100 && fscanf(file, "%d %d %49[^\n]", &books[total].id,
                                 &books[total].issued, books[total].title) == 3) {
        total++;
    }
    fclose(file);
}

void saveFile() {
    int i;
    FILE *file = fopen("books.txt", "w");
    if (file == NULL) {
        printf("Could not save the file.\n");
        return;
    }
    for (i = 0; i < total; i++) {
        fprintf(file, "%d %d %s\n", books[i].id, books[i].issued, books[i].title);
    }
    fclose(file);
}

/* Removes anything still waiting on the line. Returns 0 at end of input. */
int clearLine() {
    int c = getchar();
    while (c != '\n' && c != EOF) c = getchar();
    return c != EOF;
}

void showBook(int i) {
    printf("%d | %s | ", books[i].id, books[i].title);
    if (books[i].issued == 1) printf("Issued\n");
    else printf("Available\n");
}

int main() {
    int choice = -1, id, i;
    loadFile();

    while (choice != 0) {
        printf("\n--- LIBRARY ---\n");
        printf("1 Add  2 View all  3 Search  4 Issue  5 Return  0 Exit\n");
        printf("Choice: ");
        if (scanf("%d", &choice) != 1) {  /* letters were typed */
            choice = -1;
            if (clearLine() == 0) break;
            printf("Please enter a number.\n");
            continue;
        }

        if (choice == 2) {
            if (total == 0) printf("No books yet.\n");
            for (i = 0; i < total; i++) showBook(i);
        }
        else if (choice == 1 || (choice >= 3 && choice <= 5)) {
            printf("Book ID: ");
            if (scanf("%d", &id) != 1) {
                printf("The ID must be a number.\n");
                clearLine();
                continue;
            }
            i = findBook(id);

            if (choice == 1) {
                if (i != -1) printf("This ID already exists.\n");
                else if (total == 100) printf("The list is full.\n");
                else {
                    printf("Title: ");
                    /* the space before % skips the Enter key */
                    if (scanf(" %49[^\n]", books[total].title) != 1) break;
                    clearLine();
                    books[total].id = id;
                    books[total].issued = 0;
                    total++;
                    saveFile();
                    printf("Book added.\n");
                }
            }
            else if (i == -1) printf("Book not found.\n");
            else if (choice == 3) showBook(i);
            else if (choice == 4) {
                if (books[i].issued == 1) printf("This book is already issued.\n");
                else {
                    books[i].issued = 1;
                    saveFile();
                    printf("Book issued.\n");
                }
            }
            else {
                if (books[i].issued == 0) printf("This book was not issued.\n");
                else {
                    books[i].issued = 0;
                    saveFile();
                    printf("Book returned.\n");
                }
            }
        }
        else if (choice != 0) printf("Choose a number from 0 to 5.\n");
    }

    printf("Goodbye!\n");
    return 0;
}
