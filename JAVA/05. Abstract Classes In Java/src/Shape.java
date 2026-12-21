public abstract class Shape {
    float str1, str2;

    public Shape(float str1, float str2) {
        super();
        this.str1 = str1;
        this.str2 = str2;
    }

    public abstract float area();

    @Override
    public String toString() {
        return getClass().getSimpleName() + " (str1=" + str1 + ", str2=" + str2 + ")";
    }
}
