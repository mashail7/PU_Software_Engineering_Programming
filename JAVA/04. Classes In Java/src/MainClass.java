import java.util.ArrayList;

public class MainClass {

    public static void main(String[] args) {

        Person az = new Person("Ivan Ivanov", 20);
        Person ti = new Person("Georgi Georgiev", 19);

        Student s1 = new Student("Kalin", 21, "SI", 5.7F);
//        az.name = "Ivan Ivanov";
//        az.age = 20;
//        ti.name = "Georgi Georgiev";
//        ti.age = 19;

        az.printInfo();
        ti.printInfo();

        Object o = new Object();

        o = az;
        o = s1;
        o = 23;
        o = 2.4;
        o = "Softuerno";
        o = 'G';

        ArrayList<Object> arr = new ArrayList<>();
        arr.add(az);
        arr.add(s1);
        arr.add(100);
        arr.add(5.5);
        arr.add(4.5f);
        arr.add("Softuerno");
        arr.add('A');
        arr.add(0, new MainClass());
        arr.remove(0);

        for (int i = 0; i < arr.size(); i++) {
            System.out.println(arr.get(i).getClass().getSimpleName());
        }
    }
}
