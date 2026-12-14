
import java.util.Scanner;


class Studen{
    String name;
    int roll_no;
    int age;

     void displayStudent() {
        System.out.println("Student Name: " + name);
        System.out.println("Roll Number: " + roll_no);
        System.out.println("Age: " + age);
    }

}

public class Student{
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Studen s1 = new Studen();

        s1.name=sc.nextLine();
        s1.roll_no=sc.nextInt();
        s1.age=sc.nextInt();

        s1.displayStudent();


    }
}
 

