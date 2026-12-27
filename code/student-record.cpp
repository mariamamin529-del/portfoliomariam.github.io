// Student Record Management System
// Stores students in an array and saves them in students.txt

#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Student {
    int id;
    int semester;
    float gpa;
    string name;
};

Student list[50];
int total = 0;

// Gives the position of a student, or -1 if the ID is not in the list
int findStudent(int id) {
    for (int i = 0; i < total; i++) {
        if (list[i].id == id) return i;
    }
    return -1;
}

void loadFile() {
    ifstream file("students.txt");
    while (total < 50 && file >> list[total].id >> list[total].semester >> list[total].gpa) {
        file.ignore();                    // skip the space before the name
        getline(file, list[total].name);
        total++;
    }
}

void saveFile() {
    ofstream file("students.txt");
    for (int i = 0; i < total; i++) {
        file << list[i].id << " " << list[i].semester << " "
             << list[i].gpa << " " << list[i].name << endl;
    }
}

// Used by both Add and Update
void enterDetails(int i) {
    cin.ignore(1000, '\n');               // remove the Enter key left by cin
    cout << "Name: ";
    getline(cin, list[i].name);
    cout << "Semester (1-8): ";
    cin >> list[i].semester;
    cout << "GPA (0-4): ";
    cin >> list[i].gpa;
}

bool isValid(int i) {
    return !cin.fail() && list[i].name != ""
        && list[i].semester >= 1 && list[i].semester <= 8
        && list[i].gpa >= 0 && list[i].gpa <= 4;
}

void showStudent(int i) {
    cout << list[i].id << " | " << list[i].name << " | Semester "
         << list[i].semester << " | GPA " << list[i].gpa << endl;
}

int main() {
    int choice = -1, id, i;
    loadFile();

    while (choice != 0) {
        cout << "\n--- STUDENT RECORDS ---\n";
        cout << "1 Add  2 View all  3 Search  4 Update  5 Delete  0 Exit\n";
        cout << "Choice: ";
        cin >> choice;

        if (cin.eof()) break;
        if (cin.fail()) {                 // letters were typed
            cin.clear();
            cin.ignore(1000, '\n');
            choice = -1;
            cout << "Please enter a number.\n";
            continue;
        }

        if (choice == 2) {
            if (total == 0) cout << "No records yet.\n";
            for (i = 0; i < total; i++) showStudent(i);
        }
        else if (choice == 1 || (choice >= 3 && choice <= 5)) {
            cout << "Student ID: ";
            cin >> id;
            if (cin.fail()) continue;     // the loop above shows the message
            i = findStudent(id);

            if (choice == 1) {
                if (i != -1) cout << "This ID already exists.\n";
                else if (total == 50) cout << "The list is full.\n";
                else {
                    list[total].id = id;
                    enterDetails(total);
                    if (isValid(total)) {
                        total++;
                        saveFile();
                        cout << "Student added.\n";
                    }
                    else cout << "Wrong details. Student not added.\n";
                }
            }
            else if (i == -1) cout << "Student not found.\n";
            else if (choice == 3) showStudent(i);
            else if (choice == 4) {
                Student old = list[i];    // keep a copy in case of wrong input
                enterDetails(i);
                if (isValid(i)) {
                    saveFile();
                    cout << "Student updated.\n";
                }
                else {
                    list[i] = old;
                    cout << "Wrong details. Nothing changed.\n";
                }
            }
            else {
                for (; i < total - 1; i++) list[i] = list[i + 1];
                total--;
                saveFile();
                cout << "Student deleted.\n";
            }
        }
        else if (choice != 0) cout << "Choose a number from 0 to 5.\n";
    }

    cout << "Goodbye!\n";
    return 0;
}
