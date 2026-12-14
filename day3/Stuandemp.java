class Student {

    String name;
    int rollNo;
    int age;

    void displayStudent() {
        System.out.println("Student Name: " + name);
        System.out.println("Roll Number: " + rollNo);
        System.out.println("Age: " + age);
    }
}

class Employee {

    String name;
    int employeeId;
    double salary;

    void displayEmployee() {
        System.out.println("Employee Name: " + name);
        System.out.println("Employee ID: " + employeeId);
        System.out.println("Salary: " + salary);
    }
}

public class Stuandemp {

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.name = "Ganesh";
        s1.rollNo = 101;
        s1.age = 21;

        s1.displayStudent();

        System.out.println("----------------");

        Employee e1 = new Employee();

        e1.name = "Rahul";
        e1.employeeId = 501;
        e1.salary = 25000;

        e1.displayEmployee();
    }
}