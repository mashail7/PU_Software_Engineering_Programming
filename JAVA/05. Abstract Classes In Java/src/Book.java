public class Book implements Product{

    @Override
    public String getPrice(int quantity) {
        if (quantity < 100) {
            return "Promotion";
        }
        else {
            return "No promotion";
        }
    }

    @Override
    public void showName() {
        System.out.println("Book");
    }
}
