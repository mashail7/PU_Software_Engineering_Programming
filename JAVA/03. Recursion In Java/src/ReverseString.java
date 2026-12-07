public class ReverseString {

    public static String reverse(String sequence) {
        if (sequence.length() <= 1) {
            return sequence;
        }
        else {
            return reverse(sequence.substring(1)) + sequence.charAt(0);
        }
    }

    public static void main(String[] args) {
        String sequence = "654321";
        System.out.println(reverse(sequence));
    }
}
