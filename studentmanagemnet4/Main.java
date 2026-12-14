import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Scanner;


public class Main {

    static ArrayList<Student> students = new ArrayList<>();

    static HashMap<Integer, Student> studentMap = new HashMap<>();

    static Scanner sc = new Scanner(System.in);

   public static void main(String[] args) {

    int choice = 0;
    
    do {
        System.out.println("\n===== STUDENT MANAGEMENT SYSTEM =====");
        System.out.println("1. Add Student");
        System.out.println("2. View All Students");
        System.out.println("3. Search Student by ID");
        System.out.println("4. Search Student by Name");
        System.out.println("5. Sort Students by Name");
        System.out.println("6. Sort Students by Marks");
        System.out.println("7. Exit");

        try {
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();

            switch (choice) {

                case 1:
                    addStudent();
                    break;

                case 2:
                    viewStudents();
                    break;

                case 3:
                    searchStudent();
                    break;

                case 4:
                    searchByName();
                    break;

                case 5:
                    sortByName();
                    break;

                case 6:
                    sortByMarks();
                    break;

                case 7:
                    System.out.println("Thank you for using the application!");
                    break;

                default:
                    System.out.println("Invalid choice! Try again.");
            }

        } catch (java.util.InputMismatchException e) {
            System.out.println("Please enter a valid number!");
            sc.nextLine();
        }

    } while (choice != 7);

    sc.close();
}


static void addStudent() {

    try {
        System.out.print("Enter Student ID: ");
        int id = sc.nextInt();
        sc.nextLine();

        System.out.print("Enter Student Name: ");
        String name = sc.nextLine();

        System.out.print("Enter Student Marks: ");
        double marks = sc.nextDouble();

        String sql = "INSERT INTO students (id, name, marks) VALUES (?, ?, ?)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.setString(2, name);
            ps.setDouble(3, marks);

            int rows = ps.executeUpdate();

            if (rows > 0) {

                Student student = new Student(id, name, marks);

                students.add(student);
                studentMap.put(id, student);

                System.out.println("Student added successfully to MySQL!");

            }
        }

    } catch (java.util.InputMismatchException e) {

        System.out.println("Invalid input! Please enter correct values.");
        sc.nextLine();

    } catch (SQLException e) {

        System.out.println("Database Error: " + e.getMessage());
    }
}

static void viewStudents() {

    String sql = "SELECT * FROM student_db.students";

    try (Connection con = DBConnection.getConnection();
         PreparedStatement ps = con.prepareStatement(sql);
         java.sql.ResultSet rs = ps.executeQuery()) {

        System.out.println("\n===== STUDENT RECORDS =====");

        boolean found = false;

        while (rs.next()) {

            System.out.println("ID: " + rs.getInt("id"));
            System.out.println("Name: " + rs.getString("name"));
            System.out.println("Marks: " + rs.getDouble("marks"));
            System.out.println("--------------------------");

            found = true;
        }

        if (!found) {
            System.out.println("No student records found!");
        }

    } catch (SQLException e) {
        System.out.println("Database Error: " + e.getMessage());
        e.printStackTrace();
    }
}
static void searchStudent() {

    System.out.print("Enter Student ID to search: ");
    int id = sc.nextInt();

    Student student = studentMap.get(id);

    if (student != null) {
        System.out.println("Student Found!");
        student.display();
    } else {
        System.out.println("Student not found!");
    }
}

static void searchByName() {

    sc.nextLine();

    System.out.print("Enter Student Name: ");
    String name = sc.nextLine();

    boolean found = false;

    for (Student s : students) {

        if (s.name.equalsIgnoreCase(name)) {
            s.display();
            found = true;
            break;
        }
    }

    if (!found) {
        System.out.println("Student not found!");
    }
}
static void sortByName() {

    students.sort((s1, s2) ->
        s1.name.compareToIgnoreCase(s2.name)
    );

    System.out.println("Students sorted by name:");

    for (Student s : students) {
        s.display();
    }
}
static void sortByMarks() {

    students.sort((s1, s2) ->
        Double.compare(s2.marks, s1.marks)
    );

    System.out.println("Students sorted by marks:");

    for (Student s : students) {
        s.display();
    }
}
}