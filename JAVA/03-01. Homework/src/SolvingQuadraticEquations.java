import java.util.Scanner;

public class SolvingQuadraticEquations {

    public static void main(String[] args) {
        Scanner scan = new Scanner(System.in);
        double a = scan.nextDouble();
        double b = scan.nextDouble();
        double c = scan.nextDouble();

        if (a == 0) {
            System.out.println("Uravnenieto ne e kvadratno!");
        } else if (a != 0) {
            double discriminant = (b * b) - 4 * a * c;

            if (discriminant > 0) {
                System.out.println("Uravnenieto ima dva korena");
                double x1 = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
                double x2 = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a);
                System.out.println("Koren 1: " + x1);
                System.out.println("Koren 2: " + x2);
            } else if (discriminant == 0) {
                System.out.println("Uravnenieto ima edin koren");
                double x = -b / (2 * a);
                System.out.println("Korena: " + x);
            } else {
                System.out.println("Uravnenieto nqma koreni");
            }
        }
        scan.close();
    }
}