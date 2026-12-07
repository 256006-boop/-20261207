package 動物シミュレーション;

import java.util.Scanner;

//メインクラス
//ゲームでの最初のキャラ設定画面
public class ZooGame {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // 飼育員作成
        System.out.print("飼育員の名前を入力してね: ");
        String keeperName = sc.nextLine();
        Keeper keeper = new Keeper(keeperName);

        // 動物選択
        System.out.println("動物を選ぼう！: 1.うさぎ  2.ペンギン 3.ダチョウ");
        int choice = sc.nextInt();
        sc.nextLine(); // 改行消費

        System.out.print("動物の名前を入力してね！: ");
        String animalName = sc.nextLine();

        Animal animal;
        
        if (choice == 1) {
            animal = new Rabbit(animalName);
        } else if (choice == 2) {
            animal = new Penguin(animalName);
        } else if (choice == 3) {
            animal = new Ostrich(animalName);
        } else {
            animal = new Rabbit(animalName);
        }
        keeper.addAnimal(animal);

        // 獣医
        Veterinarian vet = new Veterinarian("");

        Game game = new Game(keeper, animal, vet);
        game.start();

        sc.close();
    }
}