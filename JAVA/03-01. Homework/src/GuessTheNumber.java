import java.util.Random;
import java.util.Scanner;

public class GuessTheNumber {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Random rand = new Random();
        int RandomNumber = rand.nextInt(100) + 1;

        while (true) {
            int GuessedNumber = scanner.nextInt();
            if (GuessedNumber == RandomNumber) {
                System.out.println("Poznahte chisloto!!!");
                break;
            } else if (GuessedNumber < RandomNumber) {
                System.out.println("Nagore");
            } else if (GuessedNumber > RandomNumber) {
                System.out.println("Nadolu");
            }
        }
    }
}
