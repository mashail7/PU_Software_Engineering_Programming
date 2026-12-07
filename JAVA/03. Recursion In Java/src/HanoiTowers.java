public class HanoiTowers {

    static int counter;

    static void move(int n, char start, char help, char goal) {
        if (n == 1) {
            System.out.println("Ot " + start + " na " + goal);
        }
        else {
            move(n - 1, start, goal, help);
            System.out.println("Ot " + start + " na " + goal);
            move(n - 1, help, start, goal);
        }
        counter++;
    }

    public static void main(String[] args) {
        move(4,'A', 'B', 'C');
        System.out.println(counter);
    }
}
