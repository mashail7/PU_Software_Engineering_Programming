public class MinMaxArr {
    public static void main(String[] args) {

        /*int n = 5;
        int[] arr = new int[n];
        arr[0] = 1;
        arr[4] = 5;*/

        int[] arr = {10, 30, 0, -2, 30};

        int max_number = Integer.MIN_VALUE;
        int min_number = Integer.MAX_VALUE;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] > max_number) {
                max_number = arr[i];
            }
            if (arr[i] < min_number) {
                min_number = arr[i];
            }
        }
        System.out.println(max_number);
        System.out.println(min_number);
    }
}
