import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Coin = {
    name : Text;
    symbol : Text;
    currentPrice : Float;
    change24h : Float;
  };

  let coins = Map.empty<Text, Coin>();

  public shared ({ caller }) func addCoin(coin : Coin) : async () {
    if (coins.containsKey(coin.symbol)) {
      Runtime.trap("Coin already exists.");
    };
    coins.add(coin.symbol, coin);
  };

  public query ({ caller }) func getAllCoins() : async [Coin] {
    coins.values().toArray();
  };
};
