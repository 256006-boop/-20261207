package 動物シミュレーション;

import java.util.ArrayList;
import java.util.List;

class Keeper {
    private String name;
    private List<Animal> animals;

    public Keeper(String name) {
        this.name = name;
        this.animals = new ArrayList<>();
    }

    public void addAnimal(Animal a) {
        animals.add(a);
    }

    public void feed(Animal a) {
        a.eat();
    }

    public void play(Animal a) {
        a.play();
    }

    public void rest(Animal a) {
        a.rest();
    }

    public void callVet(Animal a, Veterinarian v) {
        v.treat(a);
    }
}
