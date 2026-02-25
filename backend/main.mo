import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Text "mo:core/Text";

import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";

actor {
  type UserProfiles = Map.Map<Principal, UserProfile>;
  type FoodItems = Map.Map<Nat, FoodItem>;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public type DietaryType = {
    #veg;
    #nonVeg;
    #vegan;
  };

  public type FoodItem = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    dietaryType : DietaryType;
    image : ?Storage.ExternalBlob;
    isAvailable : Bool;
    rating : Nat;
  };

  var foodItemId = 0 : Nat;

  let foodItems = Map.empty<Nat, FoodItem>();

  public query ({ caller }) func getFoodItem(id : Nat) : async ?FoodItem {
    foodItems.get(id);
  };

  public query ({ caller }) func getAllFoodItems() : async [FoodItem] {
    foodItems.values().toArray();
  };

  public query ({ caller }) func getFoodItemsByCategoryAndDietaryType(
    category : Text,
    dietaryType : DietaryType,
  ) : async [FoodItem] {
    let filtered = foodItems.values().toArray().filter(
      func(item) { item.category == category and item.dietaryType == dietaryType }
    );
    filtered;
  };

  public query ({ caller }) func getAvailableFoodItems() : async [FoodItem] {
    let filtered = foodItems.values().toArray().filter(
      func(item) { item.isAvailable }
    );
    filtered;
  };
};
