package 動物シミュレーション;

//これ飼育員
class Veterinarian {
    private String name;

    public Veterinarian(String name) {
        this.name = name;
    }

    public void treat(Animal a) {
        if (a.sick) {
            a.sick = false;
            a.health += 20;
            System.out.println(a.name + " は獣医 " + name + " に治療され、回復した！");
        } else {
            System.out.println(a.name + " は病気ではないので治療の必要はありません。");
        }
    }
}
