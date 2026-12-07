package 動物シミュレーション;

import java.util.Scanner;
//全体の流れ管理と評価
class Game {
    private int days = 30;
    private Keeper keeper;
    private Animal animal;
    private Veterinarian vet;

    public Game(Keeper keeper, Animal animal, Veterinarian vet) {
        this.keeper = keeper;
        this.animal = animal;
        this.vet = vet;
    }

    //ここからゲーム
    public void start() {
        Scanner sc = new Scanner(System.in);
        for (int day = 1; day <= days; day++) {
            System.out.println("\n=== Day " + day + " ===");
            animal.passDay();
            animal.showStatus();

            System.out.println("行動を選んでください: 1.餌を与える 2.遊ぶ 3.休憩 4.獣医を呼ぶ");
            int choice = sc.nextInt();

            switch (choice) {
                case 1: keeper.feed(animal); break;
                case 2: keeper.play(animal); break;
                case 3: keeper.rest(animal); break;
                case 4: keeper.callVet(animal, vet); break;
                default: System.out.println("無効な選択です。");
            }
        }
        endGame();
        sc.close();//閉じ
    }

    //評価
    public void endGame() {
        System.out.println("\n=== 飼育終了！結果発表 ===");
        animal.showStatus();

    //評価基準
        int score = animal.health + animal.happiness;
          if (animal.sick==true) {
        	System.out.println("ランク: C - もっと頑張りましょう。");
        }
          else if (score > 160) {
            System.out.println("ランク: S - 完璧なお世話でした！");
        } else if (score > 120) {
            System.out.println("ランク: A - とても良いお世話！");
        } else if (score > 80) {
            System.out.println("ランク: B - 普通のお世話。");
        } else {
            System.out.println("ランク: C - もっと頑張りましょう。");
        }
    }
}
