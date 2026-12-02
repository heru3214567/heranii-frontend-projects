
import java.util.*;

public class Question1 {
    public static void main(String[] args) {

        // 1. Create a Collection using ArrayList
        Collection<String> students = new ArrayList<>();

        students.add("Abel");
        students.add("Hanna");
        students.add("Samuel");
        students.add("Selam");
        students.add("Yonas");

        // 2. Print size and check empty
        System.out.println("Size: " + students.size());
        System.out.println("Is Empty? " + students.isEmpty());

        // 3. Add Meron and check Samuel
        students.add("Meron");

        System.out.println("Contains Samuel? "
                + students.contains("Samuel"));

        // 4. Remove Yonas
        students.remove("Yonas");

        System.out.println("After removing Yonas: " + students);

        // 5. Create second collection
        Collection<String> second = new ArrayList<>();

        second.add("Hanna");
        second.add("Selam");
        second.add("Kidist");

        // addAll(): Add all elements of second
        Collection<String> copy1 = new ArrayList<>(students);
        copy1.addAll(second);

        System.out.println("After addAll: " + copy1);

        // retainAll(): Keep only common elements
        Collection<String> copy2 = new ArrayList<>(students);
        copy2.retainAll(second);

        System.out.println("After retainAll: " + copy2);

        // removeAll(): Remove common elements
        Collection<String> copy3 = new ArrayList<>(students);
        copy3.removeAll(second);

        System.out.println("After removeAll: " + copy3);

        // 6. Print using for-each loop
        System.out.println("\nUsing for-each:");

        for (String name : students) {
            System.out.println(name);
        }

        // 7. Print using Iterator
        System.out.println("\nUsing Iterator:");

        Iterator<String> it = students.iterator();

        while (it.hasNext()) {
            System.out.println(it.next());
        }

        // 8. Convert Collection to String array
        String[] names = students.toArray(new String[0]);po

        System.out.println("\nArray elements:");

        for (String name : names) {
            System.out.println(name);
        }
    }
}
