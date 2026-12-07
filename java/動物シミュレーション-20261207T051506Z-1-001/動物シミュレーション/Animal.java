package 動物シミュレーション;

abstract class Animal {
    String name;
    String species;
    double length;
    double weight;
     int health;     // 0-100
     int happiness;  // 0-100
     boolean sick;

    //動物たちの行動と変化
    public Animal(String name, String species, double length, double weight) {
       this.name = name;
       this.species = species;
       this.length = length;
       this.weight = weight;
       this.health = 80;
       this.happiness = 80;
       this.sick = false;
    }

    public void passDay() {
        // 時間経過で少しずつ低下
        health -= 2;
        happiness -= 2;	
        // 健康が５０以下になると病気になる
        if (health < 50 && !sick) {
            sick = true;
            System.out.println(name + " は病気になってしまいました！");
        //体重が５以下で強制終了（死）
        if (weight>5); 
            health-=100;
        }
    }

    public void eat() {
        weight += 5;
        health += 5;
        happiness += 2;
        if (health > 100) health = 100;
        if (happiness > 100) happiness = 100;
        System.out.println(name + " は餌を食べて元気になった！");
    }

    public void play() {
    	weight -= 5;
        happiness += 10;
        health -= 2;
        if (happiness > 100) happiness = 100;
        System.out.println(name + " は楽しそうに遊んでいる！");
    }

    public void rest() {
        health += 5;
        happiness -= 1;
        if (health > 100) health = 100;
        System.out.println(name + " は休んで体力を回復した！");
    }

    public void showStatus() {
        System.out.println("【" + name + " (" + species + ")】 体長:" + length + "m  体重:" + weight + "kg  健康:" + health + "  幸福:" + happiness + (sick ? " (病気)" : ""));
    }
}
//難易度高
class Rabbit extends Animal {
    public Rabbit(String name) {
        super(name, "ウサギ", 0.3, 20.0);
    }
}
//難易度中
class Penguin extends Animal {
    public Penguin(String name) {
        super(name, "ペンギン", 1.0, 50.0);
    }
}
//難易度低
class Ostrich extends Animal {
    public Ostrich(String name) {
        super(name, "ダチョウ", 2.8, 120.0);  
        // 　　名前, 種類, 体長(m), 体重(kg)
    }
public void eat() {
    weight += 0.5;
    health += 5;
    happiness += 2;

    // ステータス調整
    if (health > 100) health = 100;
    if (happiness > 100) happiness = 100;

    System.out.println(name + " は餌を食べて元気になった！");
    
    
}
}
    
   