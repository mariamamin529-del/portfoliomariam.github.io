// Quiz and Grade Calculator
// Adds the marks of some subjects and shows the percentage and grade

#include <iostream>
using namespace std;

char findGrade(float percentage) {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
}

// Keeps asking until the number is between low and high
float readNumber(float low, float high) {
    float number;
    cin >> number;
    while (cin.fail() || number < low || number > high) {
        if (cin.eof()) return low;
        cin.clear();
        cin.ignore(1000, '\n');
        cout << "  Enter a number from " << low << " to " << high << ": ";
        cin >> number;
    }
    return number;
}

int main() {
    float obtained = 0, maximum = 0;

    cout << "--- GRADE CALCULATOR ---\n";
    cout << "How many subjects (1-10)? ";
    int subjects = readNumber(1, 10);

    for (int i = 1; i <= subjects; i++) {
        cout << "\nSubject " << i << endl;
        cout << "Maximum marks: ";
        float max = readNumber(1, 1000);
        cout << "Your marks: ";
        float marks = readNumber(0, max);

        maximum = maximum + max;
        obtained = obtained + marks;
    }

    float percentage = obtained / maximum * 100;

    cout << "\nTotal: " << obtained << " out of " << maximum << endl;
    cout << "Percentage: " << percentage << "%" << endl;
    cout << "Grade: " << findGrade(percentage) << endl;
    return 0;
}
