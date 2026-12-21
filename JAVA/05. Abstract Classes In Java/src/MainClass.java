import java.util.ArrayList;

public class MainClass {

    public static void main(String[] args) {

        ArrayList<Shape> arr = new ArrayList<Shape>();

        Triangle t1 = new Triangle(10, 20);
        Triangle t2 = new Triangle(100, 200);
        Triangle t3 = new Triangle(1, 2);

        Rectangle r1 = new Rectangle(30, 40);
        Rectangle r2 = new Rectangle(3, 4);
        Rectangle r3 = new Rectangle(300, 400);

        arr.add(t1);
        arr.add(t2);
        arr.add(t3);
        arr.add(r1);
        arr.add(r2);
        arr.add(r3);

        float maxArea = Float.MIN_VALUE;
        float maxTriangle = Float.MIN_VALUE;
        float minRectangle = Float.MAX_VALUE;
        String maxAreaFigure = "";
        for (int i = 0; i < arr.size(); i++) {
            float currentArea = arr.get(i).area();
            String name = arr.get(i).getClass().getSimpleName();
            System.out.println(currentArea);
            if (currentArea > maxArea) {
                maxArea = currentArea;
                maxAreaFigure = arr.get(i).toString();
            }
            if (name.equals("Triangle") && currentArea > maxTriangle) {
                maxTriangle = currentArea;
            }
            if (name.equals("Rectangle") && currentArea < minRectangle) {
                minRectangle = currentArea;
            }
        }
        System.out.println("Max area: " + maxArea + " - " + maxAreaFigure);
        System.out.println("Max triangle area: " + maxTriangle);
        System.out.println("Min rectangle area: " + minRectangle);
    }
}
