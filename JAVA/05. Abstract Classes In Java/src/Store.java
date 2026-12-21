public class Store {

    public static void orderInfo(Product item) {
        item.showName();
        System.out.println(item.BRAND + " " + item.PHONE);
        System.out.println(item.getPrice(50));
    }

    public static void main(String[] args) {
        Book java = new Book();
        orderInfo(java);
    }
}
