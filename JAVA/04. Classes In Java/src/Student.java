public class Student extends Person{
    String specialty;
    float avg_grade;

    public Student(String name, int age, String specialty, float avg_grade) {
        super(name, age);
        this.specialty = specialty;
        this.avg_grade = avg_grade;
    }

    public void printInfo() {
        super.printInfo();
        System.out.println(specialty + " " + avg_grade);
    }
}
