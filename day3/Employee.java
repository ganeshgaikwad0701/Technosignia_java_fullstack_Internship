
import java.util.Scanner;


class Employe{
    String Employee_Name;
    int Id;
    int Salary;

     void displayStudent() {
        System.out.println("Employee Name: " + Employee_Name);
        System.out.println("Id: " + Id);
        System.out.println("Salary: " + Salary);
    }

}

public class Employee{
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Employe s1 = new Employe();

        s1.Employee_Name=sc.nextLine();
        s1.Id=sc.nextInt();
        s1.Salary=sc.nextInt();

        s1.displayStudent();


    }
}
 

