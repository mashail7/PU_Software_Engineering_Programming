public class StringArr {
    public static void main(String[] args) {

        String[] arr = {"12", "1234", "123456", "2"};

        String longest = arr[0];

        for (int i = 1; i < arr.length; i++) {
            if (arr[i].length() > longest.length()) {
                longest = arr[i];
            }
        }

        System.out.println(longest);

        for (int i = longest.length() - 1; i >= 0; i--) {
            System.out.print(longest.charAt(i));
        }
    }
}
