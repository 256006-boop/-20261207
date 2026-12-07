package orizinal課題;

import java.util.Random;
import java.util.Scanner;

public class Janken {

		public static void main(String[] args) {
			//説明文
			System.out.println("じゃんけんゲーム");
			System.out.println("");
			System.out.println("～ルール説明～");
			System.out.println("制限時間は30秒！");
			System.out.println("時間以内に何回できるかな？");
			System.out.println("");
			System.out.println("✊←1　✌←2　✋←3で手を入力してください");
			System.out.println("5秒後に開始します");
			
			//３秒後にスタートするタイマー
			try {
				Thread.sleep(5000); // 3秒間だけ処理を止める
			} catch (InterruptedException e) {
			}
			
			//時間制限６０秒
			 long startTime = System.currentTimeMillis();
		        long timeoutMillis = 30000; // 1分 = 60秒 = 60000ミリ秒
		        long endTime = startTime + timeoutMillis;
		        
		     
		//ここからループ
		int loopCount = 255; // ループ回数を指定
	    int counter = 0;

	    for (int i = 0; i < loopCount; i++) {
			
		
			//出題
			Random random = new Random();
			int themeIndex = random.nextInt(3);
			String[] themes = { "【勝って！】", "【負けて！】", "【あいこ！】" };
			
			// CPUの手
			int pcHands = random.nextInt(3); 
			String[] hands = { "✊", "✌", "✋" };
			
			//命令表示
			System.out.println("                 ");
			System.out.println("  あいて　【" + hands[pcHands] + "】");		
			System.out.println(themes[themeIndex]);		
			System.out.println("✊：0，✌：1、✋：2");
			
			
			//ユーザーの手を読み取る
			Scanner stdin = new Scanner(System.in);
			int userHands = stdin.nextInt();

	        // 入力チェック、(繰り返す？ミスったらくりかえす)
	        while (userHands < 0 || userHands > 2) {
	            System.out.println("✊：0,✌：1,✋：2");
	            userHands = stdin.nextInt();
	        }
	        
			// 判定
			String result = null;
			
			
			//「勝て」のとき　　　セリフ追加したい
			if(themeIndex == 0) {
				if((userHands == 0 && pcHands == 1) || (userHands == 1 && pcHands == 2) || (userHands == 2 && pcHands == 0)) {
					result = "勝利";
					System.out.println("う～ん！いい手だっ！！！");
					counter = i + 1; // カウンターをインクリメント
					
				}else {
					result = "負け。";
					System.out.println("おっとぉ？");
				}
				
				
				//「負けて」のとき
			} else if(themeIndex == 1) {
				if((userHands == 0 && pcHands == 2) || (userHands == 1 && pcHands == 0) || (userHands == 2 && pcHands == 1)) {
					result = "勝ち";
					counter = i + 1; // カウンターをインクリメント
					System.out.println("まぁだまだいけるよおおおおおおおおおおおお！？");
				}else {
					result = "負け";
					System.out.println("そんな手も素敵ぃっ！！");
				}
				
				
				//「あいこ！」のとき
			}else if(themeIndex == 2) {
				if((userHands == pcHands)) {
					result = "勝ち";
					System.out.println("いいよ2ぉ！もっとだ！！！");
					counter = i + 1; // カウンターをインクリメント
				}else {
					result = "負け";
					System.out.println("。。。");
				}
			}
	       
			
			
			
			// 判定結果の表示
			System.out.println(result);
			
			
			
			//タイムアウト処理
			if (System.currentTimeMillis() >= endTime) {
                System.out.println("タイムアップ！お疲れさまでした。");
                break; // ループを抜ける
            }
        
			//ここまでループ
		}	
	    System.out.println("勝利回数 " + counter + " 回！！");
	    if(counter>30) {
	    	System.out.println("ほんとにちゃんとやった？");
	    }
	    }
		
		}
//メソッド分けしたかった