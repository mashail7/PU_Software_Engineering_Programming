public interface Product {
    public static final String BRAND = "My Corporation";
    public String PHONE = "0987654321";

    public abstract String getPrice(int quantity);
    public void showName();
}
