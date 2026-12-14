class Studen{
    private String name;
    private int rollNo;

    // Constructor
    Studen(String name, int rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }

    // Getter methods
    public String getName() {
        return name;
    }

    public int getRollNo() {
        return rollNo;
    }

    void display() {
        System.out.println("Name: " + getName());
        System.out.println("Roll No: " + getRollNo());
    }
}

public class Dimag{
    public static void main(String[] args) {
        Studen s1 = new Studen("Ganesh", 101);
        s1.display();
    }
}
