import { useState } from "react";

// ─── RECIPES ────────────────────────────────────────────────────────────────
const recipes = [
  { id:1, name:"Scrambled Egg & Rice Bowl", emoji:"🍳", tag:"Breakfast", macros:{cal:540,protein:36,carbs:58,fat:14}, totalCost:1.20, servings:1, ingredients:[{item:"Eggs, 4 whole",cost:0.80},{item:"White rice (¾ cup dry)",cost:0.25},{item:"Butter (½ tsp)",cost:0.05},{item:"Salt, pepper, garlic powder",cost:0.05},{item:"Hot sauce (optional)",cost:0.05}], steps:["Cook rice per package directions.","Melt butter in a pan over medium-low heat.","Crack in eggs and scramble slowly until just set.","Season with salt, pepper, garlic powder.","Serve eggs over rice with hot sauce if you like."] },
  { id:2, name:"Beef & Egg Breakfast Hash", emoji:"🥩", tag:"Breakfast", macros:{cal:620,protein:48,carbs:18,fat:38}, totalCost:2.10, servings:1, ingredients:[{item:"Ground beef 90/10 (4 oz)",cost:1.20},{item:"Eggs, 2 whole",cost:0.40},{item:"Potato, 1 small",cost:0.30},{item:"Onion powder, garlic powder",cost:0.05},{item:"Salt & pepper",cost:0.05},{item:"Olive oil (½ tsp)",cost:0.10}], steps:["Dice potato small and microwave 3 min to par-cook.","Brown ground beef in oiled skillet, break it up, drain fat.","Add potato to skillet, cook until golden.","Push to side, scramble eggs in same pan.","Mix everything together, season and serve."] },
  { id:3, name:"Oat & Egg Pancakes", emoji:"🥞", tag:"Breakfast", macros:{cal:480,protein:34,carbs:56,fat:10}, totalCost:1.10, servings:1, ingredients:[{item:"Rolled oats (½ cup)",cost:0.15},{item:"Eggs, 3 whole",cost:0.60},{item:"Banana, ½",cost:0.13},{item:"Cinnamon & pinch of salt",cost:0.03},{item:"Cooking spray / butter",cost:0.05},{item:"Honey (1 tsp)",cost:0.10},{item:"Milk, splash",cost:0.04}], steps:["Blend oats, eggs, banana, milk, cinnamon, and salt until smooth.","Heat a non-stick pan over medium, spray or add butter.","Pour small rounds of batter, cook 2 min per side until golden.","Stack and drizzle with honey."] },
  { id:4, name:"Savory Egg Muffins", emoji:"🧁", tag:"Breakfast", macros:{cal:390,protein:32,carbs:8,fat:26}, totalCost:1.40, servings:2, ingredients:[{item:"Eggs, 6 whole",cost:1.20},{item:"Ground beef 90/10 (2 oz)",cost:0.60},{item:"Onion powder, garlic powder",cost:0.05},{item:"Salt & pepper",cost:0.05},{item:"Cooking spray",cost:0.05},{item:"Shredded cheese (1 tbsp)",cost:0.15}], steps:["Preheat oven to 375°F. Spray a 6-cup muffin tin.","Brown and crumble ground beef, season with spices.","Whisk eggs with salt and pepper.","Divide beef among muffin cups, pour egg mixture over.","Bake 18–20 min until set. Makes 6 muffins."] },
  { id:5, name:"Beef & Egg Burrito", emoji:"🌯", tag:"Breakfast", macros:{cal:640,protein:46,carbs:44,fat:28}, totalCost:2.10, servings:1, ingredients:[{item:"Ground beef 90/10 (3 oz)",cost:0.90},{item:"Eggs, 2 whole",cost:0.40},{item:"Flour tortilla (1 large)",cost:0.15},{item:"Shredded cheese (2 tbsp)",cost:0.20},{item:"Salsa (2 tbsp)",cost:0.15},{item:"Garlic powder, salt, pepper",cost:0.05}], steps:["Brown beef in skillet, season and drain fat.","Scramble eggs in same pan, mix with beef.","Warm tortilla 20 sec in microwave.","Fill with beef-egg mix, cheese, and salsa.","Roll tight and eat."] },
  { id:6, name:"Overnight Oats", emoji:"🌙", tag:"Breakfast", macros:{cal:440,protein:30,carbs:58,fat:8}, totalCost:1.00, servings:1, ingredients:[{item:"Rolled oats (½ cup)",cost:0.15},{item:"Milk (¾ cup)",cost:0.22},{item:"Eggs, 2 (whites scrambled on side)",cost:0.40},{item:"Banana, ½ mashed in",cost:0.13},{item:"Honey (1 tsp)",cost:0.10}], steps:["Mix oats, milk, mashed banana, and honey in a jar.","Cover and refrigerate overnight.","In the morning, scramble egg whites separately.","Eat oats cold or warm, with egg whites on the side."] },
  { id:7, name:"Chicken & Rice Bowl", emoji:"🍚", tag:"Lunch", macros:{cal:680,protein:55,carbs:74,fat:12}, totalCost:2.20, servings:1, ingredients:[{item:"Chicken thighs (6 oz)",cost:0.95},{item:"White rice (¾ cup dry)",cost:0.25},{item:"Frozen broccoli (1 cup)",cost:0.45},{item:"Soy sauce (1 tbsp)",cost:0.10},{item:"Garlic powder, salt, pepper",cost:0.10},{item:"Olive oil (½ tsp)",cost:0.15}], steps:["Season chicken with garlic powder, salt, and pepper.","Cook in oiled skillet 6–7 min per side until 165°F.","Cook rice per package directions.","Microwave frozen broccoli 3 min, drain.","Plate everything and drizzle soy sauce over chicken."] },
  { id:8, name:"Ground Beef & Bean Skillet", emoji:"🥘", tag:"Lunch", macros:{cal:720,protein:58,carbs:50,fat:22}, totalCost:2.50, servings:2, ingredients:[{item:"Ground beef 90/10 (½ lb)",cost:1.50},{item:"Canned black beans (1 can)",cost:0.75},{item:"Canned diced tomatoes (½ can)",cost:0.40},{item:"Onion (½ small)",cost:0.20},{item:"Chili powder, cumin, garlic powder",cost:0.15},{item:"Salt & pepper",cost:0.05}], steps:["Brown ground beef in skillet, drain excess fat.","Add onion, cook 2–3 min until soft.","Stir in spices, tomatoes, and drained beans.","Simmer 5–8 min.","Serve over rice or with tortillas."] },
  { id:9, name:"Chicken Quesadilla", emoji:"🫓", tag:"Lunch", macros:{cal:590,protein:48,carbs:42,fat:20}, totalCost:2.00, servings:1, ingredients:[{item:"Chicken breast (5 oz)",cost:1.00},{item:"Flour tortillas (2 large)",cost:0.30},{item:"Shredded cheese (¼ cup)",cost:0.40},{item:"Garlic powder, cumin, salt",cost:0.05},{item:"Cooking spray",cost:0.05},{item:"Salsa for dipping",cost:0.20}], steps:["Season and cook chicken in a skillet, slice thin.","Lay tortilla flat, add cheese and chicken on half.","Fold over and cook in sprayed pan 2–3 min per side until golden.","Slice and serve with salsa."] },
  { id:10, name:"Beef Rice Bowl with Egg", emoji:"🍱", tag:"Lunch", macros:{cal:750,protein:54,carbs:68,fat:24}, totalCost:2.40, servings:1, ingredients:[{item:"Ground beef 90/10 (5 oz)",cost:1.50},{item:"White rice (¾ cup dry)",cost:0.25},{item:"Egg, 1 fried",cost:0.20},{item:"Soy sauce (1 tbsp)",cost:0.10},{item:"Garlic powder, salt",cost:0.05},{item:"Sesame oil (¼ tsp, optional)",cost:0.10}], steps:["Cook rice per package directions.","Brown and season ground beef, drain fat.","Fry egg sunny side up in same pan.","Layer rice, then beef, then egg on top.","Drizzle with soy sauce and sesame oil."] },
  { id:11, name:"Chicken Wrap", emoji:"🌮", tag:"Lunch", macros:{cal:520,protein:44,carbs:40,fat:16}, totalCost:1.80, servings:1, ingredients:[{item:"Chicken breast (5 oz)",cost:1.00},{item:"Flour tortilla (1 large)",cost:0.15},{item:"Romaine lettuce (handful)",cost:0.20},{item:"Mustard or hot sauce",cost:0.05},{item:"Shredded cheese (2 tbsp)",cost:0.20},{item:"Salt, garlic powder, paprika",cost:0.05},{item:"Olive oil (½ tsp)",cost:0.15}], steps:["Season chicken and cook in oiled skillet until 165°F, slice thin.","Lay out tortilla, spread mustard or hot sauce.","Add lettuce, chicken, and cheese.","Roll tight and serve."] },
  { id:12, name:"Egg Fried Noodles", emoji:"🍜", tag:"Lunch", macros:{cal:520,protein:30,carbs:62,fat:16}, totalCost:1.10, servings:1, ingredients:[{item:"Ramen noodles (1 pack, no seasoning)",cost:0.25},{item:"Eggs, 3 whole",cost:0.60},{item:"Soy sauce (1½ tbsp)",cost:0.10},{item:"Garlic powder",cost:0.03},{item:"Olive oil (½ tsp)",cost:0.10},{item:"Frozen peas (¼ cup)",cost:0.12}], steps:["Cook ramen noodles, drain.","Heat oil in pan on high, add noodles and stir-fry 1 min.","Push to side, scramble eggs in pan.","Add peas, mix everything together.","Pour soy sauce over, toss and serve."] },
  { id:13, name:"Sweet Potato & Chicken", emoji:"🍠", tag:"Lunch", macros:{cal:580,protein:48,carbs:54,fat:10}, totalCost:2.10, servings:1, ingredients:[{item:"Chicken breast (5 oz)",cost:1.00},{item:"Sweet potato, 1 medium",cost:0.60},{item:"Garlic powder, paprika, salt",cost:0.05},{item:"Olive oil (1 tsp)",cost:0.20},{item:"Hot sauce (optional)",cost:0.05}], steps:["Microwave sweet potato 5–7 min until fork-tender.","Season chicken with spices and cook in oiled pan 6–7 min/side.","Slice chicken and serve alongside sweet potato.","Add hot sauce if you like heat."] },
  { id:14, name:"Beef Taco Bowls", emoji:"🌮", tag:"Dinner", macros:{cal:710,protein:52,carbs:60,fat:24}, totalCost:2.30, servings:2, ingredients:[{item:"Ground beef 90/10 (½ lb)",cost:1.50},{item:"White rice (1 cup dry)",cost:0.30},{item:"Canned black beans (½ can)",cost:0.38},{item:"Taco seasoning (1 packet)",cost:0.25},{item:"Salsa (3 tbsp)",cost:0.20},{item:"Shredded cheese (2 tbsp)",cost:0.20}], steps:["Cook rice.","Brown ground beef, drain fat, add taco seasoning and splash of water.","Warm beans in microwave.","Layer rice, beef, beans in a bowl.","Top with salsa and cheese."] },
  { id:15, name:"Chicken Stir-Fry & Noodles", emoji:"🍜", tag:"Dinner", macros:{cal:660,protein:50,carbs:72,fat:14}, totalCost:2.20, servings:1, ingredients:[{item:"Chicken breast (5 oz)",cost:1.00},{item:"Ramen noodles (1 pack, no seasoning)",cost:0.25},{item:"Frozen stir-fry veggies (1 cup)",cost:0.50},{item:"Soy sauce (2 tbsp)",cost:0.15},{item:"Garlic powder, ginger powder",cost:0.10},{item:"Olive oil (1 tsp)",cost:0.20}], steps:["Slice chicken thin, season with garlic and ginger powder.","Cook chicken in oiled pan on high heat 4–5 min.","Add frozen veggies, stir-fry 3 min.","Cook noodles per package, drain.","Add noodles to pan, pour soy sauce over, toss and serve."] },
  { id:16, name:"Baked Chicken & Potato", emoji:"🍗", tag:"Dinner", macros:{cal:720,protein:58,carbs:46,fat:28}, totalCost:2.40, servings:1, ingredients:[{item:"Chicken thighs (6 oz)",cost:0.95},{item:"Potatoes, 2 medium",cost:0.60},{item:"Olive oil (1 tsp)",cost:0.20},{item:"Garlic powder, paprika, salt, pepper",cost:0.10},{item:"Dried oregano or Italian seasoning",cost:0.05}], steps:["Preheat oven to 400°F.","Dice potatoes, toss with half the oil and seasoning on a sheet pan.","Rub chicken with remaining oil and seasoning, place on same pan.","Bake 35–40 min, flipping potatoes halfway, until chicken hits 165°F."] },
  { id:17, name:"Beef & Pasta Skillet", emoji:"🍝", tag:"Dinner", macros:{cal:780,protein:54,carbs:78,fat:22}, totalCost:2.50, servings:2, ingredients:[{item:"Ground beef 90/10 (½ lb)",cost:1.50},{item:"Pasta (2 cups dry)",cost:0.40},{item:"Canned diced tomatoes (1 can)",cost:0.80},{item:"Garlic powder, Italian seasoning",cost:0.10},{item:"Salt & pepper",cost:0.05},{item:"Shredded cheese (optional)",cost:0.20}], steps:["Cook pasta per package, drain, reserve ½ cup pasta water.","Brown ground beef in skillet, drain fat.","Add canned tomatoes and spices, simmer 5 min.","Toss in cooked pasta, add pasta water to loosen if needed.","Top with cheese and serve."] },
  { id:18, name:"Garlic Butter Chicken & Pasta", emoji:"🧄", tag:"Dinner", macros:{cal:720,protein:54,carbs:74,fat:18}, totalCost:2.40, servings:1, ingredients:[{item:"Chicken breast (5 oz)",cost:1.00},{item:"Pasta (1½ cups dry)",cost:0.30},{item:"Butter (1 tbsp)",cost:0.15},{item:"Garlic powder (1 tsp)",cost:0.05},{item:"Italian seasoning, salt, pepper",cost:0.05},{item:"Parmesan or shredded cheese",cost:0.25},{item:"Olive oil (½ tsp)",cost:0.10}], steps:["Cook pasta, drain, reserve ¼ cup pasta water.","Season chicken and cook in oiled pan until 165°F, slice.","Melt butter in pan, add garlic powder and Italian seasoning.","Toss pasta in garlic butter, add pasta water to loosen.","Top with chicken and cheese."] },
  { id:19, name:"Ground Beef Stuffed Potato", emoji:"🥔", tag:"Dinner", macros:{cal:650,protein:46,carbs:62,fat:20}, totalCost:2.10, servings:1, ingredients:[{item:"Russet potato, 1 large",cost:0.50},{item:"Ground beef 90/10 (4 oz)",cost:1.20},{item:"Shredded cheese (2 tbsp)",cost:0.20},{item:"Sour cream or salsa (1 tbsp)",cost:0.10},{item:"Garlic powder, salt, pepper",cost:0.05}], steps:["Microwave potato 7–9 min until soft, flipping halfway.","Brown ground beef with spices, drain fat.","Slice potato open, fluff inside with fork.","Stuff with beef, top with cheese and sour cream or salsa."] },
  { id:20, name:"Chicken Burrito Bowl", emoji:"🫔", tag:"Dinner", macros:{cal:690,protein:52,carbs:70,fat:16}, totalCost:2.30, servings:1, ingredients:[{item:"Chicken breast (5 oz)",cost:1.00},{item:"White rice (¾ cup dry)",cost:0.25},{item:"Canned black beans (½ cup)",cost:0.38},{item:"Salsa (3 tbsp)",cost:0.20},{item:"Cumin, chili powder, garlic powder",cost:0.10},{item:"Shredded cheese (2 tbsp)",cost:0.20},{item:"Lime juice (squeeze)",cost:0.10}], steps:["Cook rice, fluff and squeeze lime over it.","Season chicken with spices and cook until 165°F, dice.","Warm beans in microwave or small pot.","Build bowl: rice → beans → chicken → salsa → cheese."] },
  { id:21, name:"Banana Mass Shake", emoji:"🥤", tag:"Post-Workout", macros:{cal:460,protein:22,carbs:64,fat:10}, totalCost:0.90, servings:1, ingredients:[{item:"Whole milk (1 cup)",cost:0.30},{item:"Banana, 1 frozen",cost:0.25},{item:"Rolled oats (¼ cup)",cost:0.08},{item:"Honey (1 tsp)",cost:0.10},{item:"Cocoa powder (1 tsp)",cost:0.07},{item:"Ice cubes",cost:0.00}], steps:["Freeze banana overnight for creamy texture.","Add all ingredients to blender.","Blend 30–45 sec until smooth.","Drink immediately post-workout."] },
  { id:22, name:"Egg & Rice Recovery Plate", emoji:"⚡", tag:"Post-Workout", macros:{cal:510,protein:34,carbs:58,fat:12}, totalCost:1.05, servings:1, ingredients:[{item:"Eggs, 3 whole",cost:0.60},{item:"White rice (¾ cup cooked)",cost:0.20},{item:"Soy sauce (1 tbsp)",cost:0.10},{item:"Butter (½ tsp)",cost:0.05},{item:"Salt & pepper",cost:0.05}], steps:["Scramble eggs in buttered pan.","Serve over reheated rice.","Drizzle soy sauce over everything.","Eat within 30 min post-workout for best recovery."] },
  { id:23, name:"Chicken & Oat Bowl", emoji:"💪", tag:"Post-Workout", macros:{cal:580,protein:50,carbs:54,fat:10}, totalCost:1.60, servings:1, ingredients:[{item:"Chicken breast (4 oz)",cost:0.80},{item:"Rolled oats (½ cup)",cost:0.15},{item:"Banana, ½",cost:0.13},{item:"Honey (1 tsp)",cost:0.10},{item:"Cinnamon",cost:0.02},{item:"Salt & garlic powder (for chicken)",cost:0.05}], steps:["Cook oats, stir in cinnamon, top with banana and honey.","Season and pan-cook chicken until 165°F.","Slice chicken and serve alongside oat bowl.","Simple carbs + protein combo for recovery."] },
  { id:24, name:"Beef Chili", emoji:"🌶️", tag:"Meal Prep", macros:{cal:560,protein:46,carbs:48,fat:18}, totalCost:2.20, servings:4, ingredients:[{item:"Ground beef 90/10 (1 lb)",cost:3.00},{item:"Canned kidney beans (1 can)",cost:0.75},{item:"Canned diced tomatoes (1 can)",cost:0.80},{item:"Chili powder (2 tbsp)",cost:0.20},{item:"Cumin, garlic powder",cost:0.10},{item:"Salt, pepper, onion (½)",cost:0.15}], steps:["Brown beef with diced onion, drain fat.","Add all remaining ingredients plus ½ cup water.","Simmer 20–25 min, stirring occasionally.","Makes 4 servings. Store in fridge up to 5 days.","Serve over rice or with tortillas."] },
  { id:25, name:"Chicken Soup", emoji:"🍲", tag:"Meal Prep", macros:{cal:480,protein:44,carbs:42,fat:10}, totalCost:2.00, servings:3, ingredients:[{item:"Chicken breast (¾ lb)",cost:1.50},{item:"Chicken broth / bouillon (4 cups)",cost:0.40},{item:"Carrots, 2 medium",cost:0.30},{item:"Egg noodles or rice (1 cup dry)",cost:0.25},{item:"Garlic powder, onion powder, salt",cost:0.05}], steps:["Add chicken and broth to a pot, bring to boil.","Add sliced carrots and spices, simmer 15 min.","Remove chicken, shred with two forks, return to pot.","Add noodles or rice, cook per package directions.","Stores 4 days in fridge."] },
  { id:26, name:"Beef & Potato Hash Prep", emoji:"🍳", tag:"Meal Prep", macros:{cal:620,protein:44,carbs:50,fat:22}, totalCost:2.30, servings:3, ingredients:[{item:"Ground beef 90/10 (¾ lb)",cost:2.25},{item:"Potatoes, 3 medium",cost:0.90},{item:"Onion, ½ large",cost:0.25},{item:"Garlic powder, paprika, salt, pepper",cost:0.10},{item:"Olive oil (1 tsp)",cost:0.20}], steps:["Dice potatoes small and microwave 4 min to par-cook.","Brown beef with onion in oiled skillet, drain fat.","Add potatoes and spices, cook until potatoes are golden.","Makes 3 servings. Reheat in microwave during the week."] },
  { id:27, name:"Chicken Fried Rice", emoji:"🍚", tag:"Lunch", macros:{cal:640,protein:48,carbs:66,fat:16}, totalCost:2.10, servings:1, ingredients:[{item:"Chicken breast (4 oz)",cost:0.80},{item:"Cooked rice (1½ cups)",cost:0.30},{item:"Eggs, 2 whole",cost:0.40},{item:"Soy sauce (2 tbsp)",cost:0.15},{item:"Frozen mixed veggies (½ cup)",cost:0.25},{item:"Garlic powder, oil",cost:0.20}], steps:["Dice and cook chicken in oiled pan, set aside.","Add rice to same pan on high, stir-fry 2 min.","Push to side, scramble 2 eggs in pan.","Add veggies, chicken, soy sauce, toss everything.","Cook 2 more min and serve."] },
  { id:28, name:"Beef Egg Fried Rice", emoji:"🥢", tag:"Dinner", macros:{cal:700,protein:50,carbs:64,fat:22}, totalCost:2.20, servings:1, ingredients:[{item:"Ground beef 90/10 (4 oz)",cost:1.20},{item:"Cooked rice (1½ cups)",cost:0.30},{item:"Eggs, 2 whole",cost:0.40},{item:"Soy sauce (2 tbsp)",cost:0.15},{item:"Garlic powder, oil",cost:0.15}], steps:["Brown beef in oiled skillet, drain fat.","Add rice to pan, stir-fry 2 min on high heat.","Push to side, scramble eggs in pan.","Mix everything, pour soy sauce over.","Toss and serve hot."] },
  { id:29, name:"Egg Drop Ramen", emoji:"🍥", tag:"Lunch", macros:{cal:430,protein:28,carbs:50,fat:14}, totalCost:0.90, servings:1, ingredients:[{item:"Ramen noodles (1 pack, no seasoning)",cost:0.25},{item:"Eggs, 2 whole",cost:0.40},{item:"Chicken bouillon cube (1)",cost:0.10},{item:"Soy sauce (1 tbsp)",cost:0.10},{item:"Garlic powder, pepper",cost:0.05}], steps:["Boil 2 cups water, dissolve bouillon cube.","Add noodles and cook 3 min.","Crack eggs directly into simmering broth, stir gently.","Add soy sauce and garlic powder.","Serve immediately in a bowl."] },
  { id:30, name:"Sheet Pan Chicken & Veggies", emoji:"🥦", tag:"Dinner", macros:{cal:560,protein:52,carbs:30,fat:20}, totalCost:2.20, servings:1, ingredients:[{item:"Chicken breast (6 oz)",cost:1.20},{item:"Frozen broccoli (1 cup)",cost:0.45},{item:"Potato, 1 medium",cost:0.30},{item:"Olive oil (1 tsp)",cost:0.20},{item:"Garlic powder, paprika, salt, pepper",cost:0.10}], steps:["Preheat oven to 425°F.","Dice potato, thaw broccoli slightly.","Toss all veggies with half the oil and seasoning on sheet pan.","Rub chicken with remaining oil and seasoning, add to pan.","Bake 25–30 min until chicken is 165°F."] },
];

// ─── WORKOUT DATA ────────────────────────────────────────────────────────────
const workoutDays = [
  { day:1, label:"Day 1", title:"Upper Strength", color:"#3b82f6", emoji:"💪", focus:"Strength",
    exercises:[
      { name:"Weighted Pull-Ups", sets:"5", reps:"5", note:"⭐ MVP — use a belt/dumbbell between knees" },
      { name:"Incline DB Press", sets:"4", reps:"6–10", note:"" },
      { name:"Barbell Row", sets:"3", reps:"6–10", note:"" },
      { name:"Overhead Press (OHP)", sets:"3", reps:"6–8", note:"" },
      { name:"Face Pulls", sets:"3", reps:"15", note:"For shoulder health" },
    ]},
  { day:2, label:"Day 2", title:"Lower Strength", color:"#f59e0b", emoji:"🦵", focus:"Strength",
    exercises:[
      { name:"Back Squat", sets:"5", reps:"3–5", note:"⭐ MVP — go heavy, controlled descent" },
      { name:"Romanian Deadlift", sets:"3", reps:"6–8", note:"" },
      { name:"Bulgarian Split Squat", sets:"3", reps:"8/leg", note:"" },
      { name:"Calves", sets:"4", reps:"12–15", note:"" },
    ]},
  { day:3, label:"Day 3", title:"Conditioning + Speed", color:"#10b981", emoji:"⚡", focus:"Cardio",
    exercises:[
      { name:"Sprint Intervals", sets:"8–10", reps:"rounds", note:"⭐ MVP — 20 sec all-out, 40 sec rest" },
      { name:"Jump Rope", sets:"1", reps:"10–15 min", note:"" },
      { name:"Agility Drills", sets:"—", reps:"ladder/cones", note:"" },
      { name:"Core Circuit", sets:"—", reps:"3 rounds", note:"Planks, hollow holds, leg raises" },
    ]},
  { day:4, label:"Day 4", title:"Upper Hypertrophy", color:"#8b5cf6", emoji:"🏋️", focus:"Hypertrophy",
    exercises:[
      { name:"Dips", sets:"4", reps:"8–12", note:"⭐ MVP — add weight when easy" },
      { name:"Pull-Ups", sets:"3", reps:"max", note:"" },
      { name:"Incline DB Press", sets:"3", reps:"10–12", note:"" },
      { name:"Lateral Raises", sets:"4", reps:"15–20", note:"Light weight, controlled" },
      { name:"Arms (Curls + Triceps)", sets:"3", reps:"12–15", note:"Superset to save time" },
    ]},
  { day:5, label:"Day 5", title:"Lower + Explosive", color:"#ef4444", emoji:"🔥", focus:"Power",
    exercises:[
      { name:"Trap Bar Deadlift", sets:"4", reps:"3–5", note:"⭐ MVP — explosive off the floor" },
      { name:"Box Jumps", sets:"3", reps:"6–8", note:"Full reset between reps" },
      { name:"Walking Lunges", sets:"3", reps:"12/leg", note:"" },
      { name:"Hamstring Curls", sets:"3", reps:"12–15", note:"" },
    ]},
  { day:6, label:"Day 6", title:"Optional Calisthenics", color:"#6b7280", emoji:"🤸", focus:"Optional",
    exercises:[
      { name:"Pull-Ups", sets:"4", reps:"max", note:"⭐ MVP" },
      { name:"Push-Ups", sets:"4", reps:"max", note:"" },
      { name:"Dips", sets:"3", reps:"max", note:"" },
    ]},
];

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const CALORIE_GOAL = 2500;
const PROTEIN_GOAL = 160;
const CARBS_GOAL   = 250;
const FAT_GOAL     = 65;

const TAG_COLORS = { Breakfast:"#f59e0b", Lunch:"#10b981", Dinner:"#ef4444", "Post-Workout":"#3b82f6", "Meal Prep":"#8b5cf6" };
const TAG_ICONS  = { Breakfast:"🌅", Lunch:"☀️", Dinner:"🌙", "Post-Workout":"⚡", "Meal Prep":"📦" };
const TAGS = ["All","Breakfast","Lunch","Dinner","Post-Workout","Meal Prep"];

// ─── SMALL HELPERS ───────────────────────────────────────────────────────────
function MacroBar({ label, val, max, color }) {
  const pct = Math.min((val/max)*100, 100);
  return (
    <div style={{ marginBottom:10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#9ca3af", marginBottom:3 }}>
        <span>{label}</span>
        <span style={{ color }}>{val}<span style={{color:"#4b5563"}}>/{max}</span></span>
      </div>
      <div style={{ height:7, background:"#1f1f1f", borderRadius:99, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${pct}%`, background:color, borderRadius:99, transition:"width .4s" }} />
      </div>
    </div>
  );
}

// ─── TRACKER PANEL ───────────────────────────────────────────────────────────
function TrackerPanel({ log, onRemove }) {
  const t = log.reduce((a,e) => ({
    cal: a.cal+e.macros.cal, protein: a.protein+e.macros.protein,
    carbs: a.carbs+e.macros.carbs, fat: a.fat+e.macros.fat, cost: a.cost+e.totalCost
  }), {cal:0,protein:0,carbs:0,fat:0,cost:0});

  const pct   = Math.min(Math.round((t.cal/CALORIE_GOAL)*100),100);
  const over  = t.cal > CALORIE_GOAL;
  const barC  = over ? "#ef4444" : t.cal > CALORIE_GOAL*.9 ? "#f97316" : "#22c55e";

  return (
    <div style={{ background:"#111", borderRadius:12, border:"1px solid #1f1f1f", overflow:"hidden" }}>
      {/* hero calorie */}
      <div style={{ background:"linear-gradient(135deg,#100000,#1c0800)", padding:"20px 22px 16px", borderBottom:"1px solid #2a1000" }}>
        <div style={{ fontSize:10, letterSpacing:"0.25em", color:"#dc2626", marginBottom:6 }}>YOUR RECOMP TARGET</div>
        <div style={{ display:"flex", alignItems:"baseline", gap:8, marginBottom:14 }}>
          <span style={{ fontSize:48, fontWeight:900, color: over?"#f87171":"#fff", lineHeight:1 }}>{t.cal.toLocaleString()}</span>
          <span style={{ fontSize:14, color:"#4b5563" }}>/ {CALORIE_GOAL.toLocaleString()} kcal</span>
        </div>
        <div style={{ height:10, background:"#1f1f1f", borderRadius:99, overflow:"hidden", marginBottom:6 }}>
          <div style={{ height:"100%", width:`${pct}%`, background:barC, borderRadius:99, transition:"width .5s" }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#6b7280" }}>
          <span>{pct}% of goal</span>
          <span style={{ color: over?"#f87171":"#86efac" }}>
            {over ? `${(t.cal-CALORIE_GOAL).toLocaleString()} over` : `${(CALORIE_GOAL-t.cal).toLocaleString()} remaining`}
          </span>
        </div>
      </div>

      {/* macro bars */}
      <div style={{ padding:"16px 22px 8px" }}>
        <div style={{ fontSize:10, letterSpacing:"0.2em", color:"#6b7280", marginBottom:12 }}>MACROS (goal ranges from plan)</div>
        <MacroBar label={`Protein (goal: ${PROTEIN_GOAL}g)`} val={t.protein} max={PROTEIN_GOAL} color="#3b82f6" />
        <MacroBar label={`Carbs (goal: ${CARBS_GOAL}g)`}   val={t.carbs}   max={CARBS_GOAL}   color="#f59e0b" />
        <MacroBar label={`Fat (goal: ${FAT_GOAL}g)`}       val={t.fat}     max={FAT_GOAL}     color="#ef4444" />
      </div>

      {/* cost */}
      <div style={{ margin:"0 22px 14px", background:"#0a0a0a", borderRadius:8, padding:"10px 14px",
        display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontSize:12, color:"#6b7280" }}>💰 Today's food cost</span>
        <span style={{ fontSize:20, fontWeight:900, color:"#4ade80" }}>${t.cost.toFixed(2)}</span>
      </div>

      {/* log */}
      <div style={{ padding:"0 22px 18px" }}>
        <div style={{ fontSize:10, letterSpacing:"0.2em", color:"#6b7280", marginBottom:10 }}>LOGGED MEALS ({log.length})</div>
        {log.length === 0 && (
          <div style={{ textAlign:"center", padding:"20px 0", color:"#374151", fontSize:13, fontStyle:"italic" }}>
            No meals yet — go to Recipes and tap "Add to Tracker"
          </div>
        )}
        {log.map((e,i) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"9px 0", borderBottom: i<log.length-1?"1px solid #1a1a1a":"none" }}>
            <div>
              <div style={{ fontSize:13, color:"#e5e7eb" }}>{e.emoji} {e.name}</div>
              <div style={{ fontSize:11, color:"#6b7280" }}>{e.macros.cal} kcal · {e.macros.protein}g pro · ${e.totalCost.toFixed(2)}</div>
            </div>
            <button onClick={() => onRemove(i)} style={{ background:"none", border:"1px solid #2a2a2a",
              color:"#6b7280", borderRadius:4, padding:"3px 9px", fontSize:11, cursor:"pointer" }}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── WORKOUT DAY CARD ────────────────────────────────────────────────────────
function WorkoutCard({ day, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov?"#1a1a1a":"#141414",
        border:`1px solid ${hov?day.color:"#1f1f1f"}`,
        borderRadius:10, padding:"18px", cursor:"pointer",
        position:"relative", overflow:"hidden",
        transform: hov?"translateY(-3px)":"none",
        transition:"all .18s",
        boxShadow: hov?`0 8px 24px ${day.color}22`:"none",
      }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:day.color }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
        <span style={{ fontSize:26 }}>{day.emoji}</span>
        <span style={{ fontSize:9, padding:"3px 8px", borderRadius:3,
          background:`${day.color}22`, color:day.color, fontWeight:700, letterSpacing:"0.1em" }}>
          {day.focus.toUpperCase()}
        </span>
      </div>
      <div style={{ fontSize:11, color:"#6b7280", marginBottom:2 }}>{day.label}</div>
      <h3 style={{ margin:"0 0 12px", fontSize:16, fontWeight:700, color:"#f0f0f0" }}>{day.title}</h3>
      <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
        {day.exercises.slice(0,3).map((ex,i) => (
          <div key={i} style={{ fontSize:12, color:"#9ca3af" }}>
            {ex.note.includes("⭐")?"⭐ ":""}<span style={{ color:"#d1d5db" }}>{ex.name}</span>
            <span style={{ color:"#4b5563" }}> {ex.sets}×{ex.reps}</span>
          </div>
        ))}
        {day.exercises.length > 3 && (
          <div style={{ fontSize:11, color:"#4b5563" }}>+{day.exercises.length-3} more exercises</div>
        )}
      </div>
      <div style={{ marginTop:12, fontSize:10, color:hov?day.color:"#4b5563", letterSpacing:"0.1em", transition:"color .15s" }}>
        VIEW FULL DAY →
      </div>
    </div>
  );
}

// ─── WORKOUT DAY DETAIL ──────────────────────────────────────────────────────
function WorkoutDetail({ day, onBack }) {
  return (
    <div style={{ maxWidth:680, margin:"0 auto", padding:"0 0 60px" }}>
      <button onClick={onBack} style={{ background:"none", border:"none", color:"#9ca3af", cursor:"pointer",
        fontSize:13, padding:"18px 20px 8px", display:"flex", alignItems:"center", gap:6,
        fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.05em" }}>
        ← BACK TO WORKOUT
      </button>

      <div style={{ margin:"0 16px 24px", borderRadius:12, overflow:"hidden",
        background:`linear-gradient(135deg,${day.color}18,#111)`, border:`1px solid ${day.color}33` }}>
        <div style={{ height:5, background:day.color }} />
        <div style={{ padding:"28px 28px 24px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <div style={{ fontSize:11, letterSpacing:"0.2em", color:day.color, fontWeight:700 }}>{day.label} · {day.focus.toUpperCase()}</div>
              <h1 style={{ fontSize:"clamp(1.6rem,4vw,2.2rem)", fontWeight:900, color:"#fff", margin:"8px 0 0", lineHeight:1.1 }}>{day.title}</h1>
            </div>
            <span style={{ fontSize:52 }}>{day.emoji}</span>
          </div>
        </div>
      </div>

      <div style={{ margin:"0 16px", background:"#111", borderRadius:12, border:"1px solid #1f1f1f", overflow:"hidden" }}>
        <div style={{ padding:"14px 22px 10px", borderBottom:"1px solid #1f1f1f" }}>
          <div style={{ fontSize:10, letterSpacing:"0.2em", color:day.color, fontWeight:700 }}>EXERCISES</div>
        </div>
        {day.exercises.map((ex,i) => (
          <div key={i} style={{
            padding:"16px 22px",
            borderBottom: i<day.exercises.length-1?"1px solid #161616":"none",
            display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12,
          }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#f0f0f0", marginBottom:3 }}>
                {ex.note.includes("⭐") && <span style={{ color:day.color, marginRight:5 }}>⭐</span>}
                {ex.name}
              </div>
              {ex.note && !ex.note.includes("⭐") && (
                <div style={{ fontSize:12, color:"#6b7280", marginTop:2 }}>{ex.note}</div>
              )}
              {ex.note.includes("⭐") && ex.note.length > 2 && (
                <div style={{ fontSize:12, color:"#6b7280", marginTop:2 }}>{ex.note.replace("⭐ ","").replace("⭐","").trim()}</div>
              )}
            </div>
            <div style={{ textAlign:"right", whiteSpace:"nowrap" }}>
              <span style={{ fontSize:18, fontWeight:900, color:day.color }}>{ex.sets}</span>
              <span style={{ fontSize:13, color:"#4b5563" }}> × </span>
              <span style={{ fontSize:16, fontWeight:700, color:"#d1d5db" }}>{ex.reps}</span>
            </div>
          </div>
        ))}
      </div>

      {day.day === 6 && (
        <div style={{ margin:"16px 16px 0", background:"#0f1a0f", border:"1px solid #1a3a1a",
          borderRadius:10, padding:"14px 18px" }}>
          <div style={{ fontSize:12, color:"#86efac" }}>💡 This day is optional — use it if you're feeling good or skip for extra recovery.</div>
        </div>
      )}
    </div>
  );
}

// ─── RECIPE CARD ─────────────────────────────────────────────────────────────
function RecipeCard({ recipe, onClick }) {
  const color = TAG_COLORS[recipe.tag] || "#dc2626";
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background: hov?"#1a1a1a":"#141414",
        border:`1px solid ${hov?color:"#1f1f1f"}`,
        borderRadius:10, padding:"18px", cursor:"pointer",
        position:"relative", overflow:"hidden",
        transform: hov?"translateY(-3px)":"none",
        transition:"all .18s",
        boxShadow: hov?`0 8px 24px ${color}22`:"none",
      }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:color }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
        <span style={{ fontSize:26 }}>{recipe.emoji}</span>
        <span style={{ fontSize:9, padding:"3px 8px", borderRadius:3,
          background:`${color}22`, color, fontWeight:700, letterSpacing:"0.1em" }}>
          {recipe.tag.toUpperCase()}
        </span>
      </div>
      <h3 style={{ margin:"0 0 3px", fontSize:15, fontWeight:700, color:"#f0f0f0", lineHeight:1.2 }}>{recipe.name}</h3>
      <div style={{ fontSize:11, color:"#4b5563", marginBottom:12 }}>
        {recipe.servings===1?"1 serving":`${recipe.servings} servings`}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:5, marginBottom:12 }}>
        {[{l:"KCAL",v:recipe.macros.cal},{l:"PRO",v:`${recipe.macros.protein}g`},
          {l:"CARB",v:`${recipe.macros.carbs}g`},{l:"FAT",v:`${recipe.macros.fat}g`}].map(m=>(
          <div key={m.l} style={{ background:"#0a0a0a", borderRadius:4, padding:"5px 2px", textAlign:"center" }}>
            <div style={{ fontSize:12, fontWeight:800, color:"#e5e7eb" }}>{m.v}</div>
            <div style={{ fontSize:8, color:"#374151", letterSpacing:"0.1em" }}>{m.l}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontSize:18, fontWeight:900, color:"#4ade80" }}>
          ${recipe.totalCost.toFixed(2)}<span style={{ fontSize:10, color:"#374151", fontWeight:400, marginLeft:3 }}>total</span>
        </span>
        <span style={{ fontSize:10, color:hov?color:"#4b5563", letterSpacing:"0.1em", transition:"color .15s" }}>VIEW →</span>
      </div>
    </div>
  );
}

// ─── RECIPE DETAIL ────────────────────────────────────────────────────────────
function RecipeDetail({ recipe, onBack, onAdd }) {
  const [added, setAdded] = useState(false);
  const color = TAG_COLORS[recipe.tag] || "#dc2626";
  const handleAdd = () => { onAdd(recipe); setAdded(true); setTimeout(()=>setAdded(false),2000); };

  return (
    <div style={{ maxWidth:720, margin:"0 auto", padding:"0 0 60px" }}>
      <button onClick={onBack} style={{ background:"none", border:"none", color:"#9ca3af", cursor:"pointer",
        fontSize:13, padding:"18px 20px 8px", display:"flex", alignItems:"center", gap:6,
        fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.05em" }}>← BACK TO RECIPES</button>

      <div style={{ margin:"0 16px 22px", borderRadius:12, overflow:"hidden",
        background:`linear-gradient(135deg,${color}18,#111)`, border:`1px solid ${color}33` }}>
        <div style={{ height:5, background:color }} />
        <div style={{ padding:"28px 28px 24px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <span style={{ fontSize:11, letterSpacing:"0.2em", color, fontWeight:700 }}>
                {TAG_ICONS[recipe.tag]} {recipe.tag.toUpperCase()}
              </span>
              <h1 style={{ fontSize:"clamp(1.5rem,4vw,2.2rem)", fontWeight:900, color:"#fff", margin:"8px 0 6px", lineHeight:1.1 }}>
                {recipe.name}
              </h1>
              <div style={{ fontSize:13, color:"#6b7280" }}>
                {recipe.servings===1?"1 serving":`${recipe.servings} servings · $${(recipe.totalCost/recipe.servings).toFixed(2)}/serving`}
              </div>
            </div>
            <span style={{ fontSize:52 }}>{recipe.emoji}</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginTop:22 }}>
            {[{l:"Calories",v:recipe.macros.cal,c:"#fff"},{l:"Protein",v:`${recipe.macros.protein}g`,c:"#3b82f6"},
              {l:"Carbs",v:`${recipe.macros.carbs}g`,c:"#f59e0b"},{l:"Fat",v:`${recipe.macros.fat}g`,c:"#ef4444"}].map(m=>(
              <div key={m.l} style={{ background:"rgba(0,0,0,0.4)", borderRadius:8, padding:"12px 6px", textAlign:"center" }}>
                <div style={{ fontSize:"clamp(.9rem,3vw,1.3rem)", fontWeight:900, color:m.c }}>{m.v}</div>
                <div style={{ fontSize:9, color:"#6b7280", marginTop:3, letterSpacing:"0.1em" }}>{m.l.toUpperCase()}</div>
              </div>
            ))}
          </div>
          <button onClick={handleAdd} style={{ marginTop:18, width:"100%", padding:"13px",
            background: added?"#166534":color, border:"none", borderRadius:8, color:"#fff",
            fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Trebuchet MS',sans-serif",
            letterSpacing:"0.06em", transition:"background .2s" }}>
            {added?"✓ ADDED TO TRACKER":"+ ADD TO CALORIE TRACKER"}
          </button>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, padding:"0 16px" }}>
        <div style={{ background:"#111", borderRadius:10, border:"1px solid #1f1f1f", overflow:"hidden" }}>
          <div style={{ padding:"14px 18px 10px", borderBottom:"1px solid #1f1f1f" }}>
            <div style={{ fontSize:10, letterSpacing:"0.2em", color, fontWeight:700 }}>INGREDIENTS</div>
          </div>
          {recipe.ingredients.map((ing,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:"space-between",
              padding:"9px 18px", borderBottom:i<recipe.ingredients.length-1?"1px solid #161616":"none", fontSize:13 }}>
              <span style={{ color:"#d1d5db" }}>{ing.item}</span>
              <span style={{ color:"#4ade80", fontWeight:700, whiteSpace:"nowrap", marginLeft:8 }}>
                {ing.cost===0?"—":`$${ing.cost.toFixed(2)}`}
              </span>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", padding:"11px 18px",
            background:"#0a1a0a", borderTop:"1px solid #1a2a1a" }}>
            <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>TOTAL</span>
            <span style={{ fontWeight:900, fontSize:18, color:"#4ade80" }}>${recipe.totalCost.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ background:"#111", borderRadius:10, border:"1px solid #1f1f1f", padding:"14px 18px 18px" }}>
          <div style={{ fontSize:10, letterSpacing:"0.2em", color, fontWeight:700, marginBottom:14 }}>HOW TO MAKE IT</div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {recipe.steps.map((step,i)=>(
              <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                <span style={{ background:color, color:"#fff", borderRadius:"50%", width:22, height:22, minWidth:22,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, marginTop:1 }}>
                  {i+1}
                </span>
                <p style={{ margin:0, fontSize:13, color:"#d1d5db", lineHeight:1.65 }}>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GROCERY DATA ────────────────────────────────────────────────────────────
const groceryItems = [
  { category:"Protein", item:"Eggs (18 pack)", qty:"1 pack", piggly:4.29, aldi:2.89, note:"Most used ingredient in the plan" },
  { category:"Protein", item:"Chicken Breast (2 lbs)", qty:"2 lbs", piggly:7.99, aldi:5.49, note:"" },
  { category:"Protein", item:"Chicken Thighs (2 lbs)", qty:"2 lbs", piggly:5.49, aldi:3.79, note:"Cheaper & more flavorful than breast" },
  { category:"Protein", item:"Ground Beef 90/10 (2 lbs)", qty:"2 lbs", piggly:9.99, aldi:6.99, note:"" },
  { category:"Carbs & Grains", item:"White Rice (5 lb bag)", qty:"1 bag", piggly:5.49, aldi:3.49, note:"Buy the big bag — lasts weeks" },
  { category:"Carbs & Grains", item:"Rolled Oats (42 oz)", qty:"1 container", piggly:5.29, aldi:3.29, note:"" },
  { category:"Carbs & Grains", item:"Ramen Noodles (6 pack)", qty:"6 pack", piggly:2.49, aldi:1.89, note:"Discard the seasoning packet" },
  { category:"Carbs & Grains", item:"Flour Tortillas (10 pack)", qty:"1 pack", piggly:3.49, aldi:2.29, note:"" },
  { category:"Carbs & Grains", item:"Pasta (16 oz)", qty:"1 box", piggly:1.99, aldi:0.99, note:"" },
  { category:"Produce", item:"Bananas (bunch ~6)", qty:"1 bunch", piggly:1.49, aldi:0.99, note:"Freeze half for shakes" },
  { category:"Produce", item:"Potatoes (5 lb bag)", qty:"1 bag", piggly:4.99, aldi:3.29, note:"" },
  { category:"Produce", item:"Sweet Potatoes (3 lbs)", qty:"3 lbs", piggly:3.99, aldi:2.79, note:"" },
  { category:"Produce", item:"Onions (3 lb bag)", qty:"1 bag", piggly:3.49, aldi:2.29, note:"" },
  { category:"Frozen", item:"Frozen Broccoli (32 oz)", qty:"1 bag", piggly:3.49, aldi:2.19, note:"Way cheaper than fresh" },
  { category:"Frozen", item:"Frozen Mixed Veggies (32 oz)", qty:"1 bag", piggly:2.99, aldi:1.89, note:"" },
  { category:"Frozen", item:"Frozen Stir-Fry Veggies (16 oz)", qty:"1 bag", piggly:2.79, aldi:1.79, note:"" },
  { category:"Canned Goods", item:"Black Beans (4 cans)", qty:"4 cans", piggly:4.76, aldi:3.16, note:"$1.19 vs $0.79 each" },
  { category:"Canned Goods", item:"Diced Tomatoes (2 cans)", qty:"2 cans", piggly:2.38, aldi:1.58, note:"" },
  { category:"Canned Goods", item:"Kidney Beans (1 can)", qty:"1 can", piggly:1.29, aldi:0.89, note:"For the chili" },
  { category:"Canned Goods", item:"Chicken Bouillon Cubes", qty:"1 box", piggly:2.49, aldi:1.49, note:"" },
  { category:"Dairy", item:"Whole Milk (1 gallon)", qty:"1 gallon", piggly:4.29, aldi:3.19, note:"For mass shakes" },
  { category:"Dairy", item:"Shredded Cheese (16 oz)", qty:"1 bag", piggly:5.49, aldi:3.49, note:"" },
  { category:"Dairy", item:"Butter (1 lb)", qty:"1 lb", piggly:4.99, aldi:3.49, note:"" },
  { category:"Dairy", item:"Sour Cream (16 oz)", qty:"1 container", piggly:2.99, aldi:1.99, note:"" },
  { category:"Sauces & Seasonings", item:"Soy Sauce (10 oz)", qty:"1 bottle", piggly:2.49, aldi:1.79, note:"" },
  { category:"Sauces & Seasonings", item:"Salsa (16 oz)", qty:"1 jar", piggly:3.49, aldi:2.19, note:"" },
  { category:"Sauces & Seasonings", item:"Hot Sauce", qty:"1 bottle", piggly:2.29, aldi:1.49, note:"" },
  { category:"Sauces & Seasonings", item:"Taco Seasoning (3 packets)", qty:"3 packets", piggly:2.97, aldi:1.47, note:"$0.99 vs $0.49 each" },
  { category:"Sauces & Seasonings", item:"Garlic Powder", qty:"1 bottle", piggly:2.49, aldi:1.29, note:"" },
  { category:"Sauces & Seasonings", item:"Chili Powder", qty:"1 bottle", piggly:2.49, aldi:1.29, note:"" },
  { category:"Sauces & Seasonings", item:"Olive Oil (16 oz)", qty:"1 bottle", piggly:6.99, aldi:4.49, note:"" },
  { category:"Sauces & Seasonings", item:"Honey (12 oz)", qty:"1 bottle", piggly:4.99, aldi:3.29, note:"" },
  { category:"Sauces & Seasonings", item:"Cocoa Powder", qty:"1 container", piggly:3.49, aldi:2.29, note:"For mass shakes" },
];
const groceryCategories = [...new Set(groceryItems.map(i => i.category))];
const catColors = { "Protein":"#ef4444","Carbs & Grains":"#f59e0b","Produce":"#10b981","Frozen":"#3b82f6","Canned Goods":"#8b5cf6","Dairy":"#ec4899","Sauces & Seasonings":"#6b7280" };

// ─── GROCERY PAGE ─────────────────────────────────────────────────────────────
function GroceryPage() {
  const [tab, setTab] = useState("compare");
  const [checked, setChecked] = useState({});
  const [catFilter, setCatFilter] = useState("All");

  const toggle = (item) => setChecked(p => ({ ...p, [item]: !p[item] }));
  const pigTotal  = groceryItems.reduce((s,i) => s+i.piggly, 0);
  const aldiTotal = groceryItems.reduce((s,i) => s+i.aldi, 0);
  const savings   = pigTotal - aldiTotal;
  const checkedPig  = groceryItems.filter(i=>checked[i.item]).reduce((s,i)=>s+i.piggly,0);
  const checkedAldi = groceryItems.filter(i=>checked[i.item]).reduce((s,i)=>s+i.aldi,0);
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const filteredG = catFilter==="All" ? groceryItems : groceryItems.filter(i=>i.category===catFilter);

  return (
    <div style={{ minHeight:"60vh" }}>
      {/* hero */}
      <div style={{ background:"linear-gradient(160deg,#0f0f0f 0%,#001a0a 55%,#0f0f0f 100%)",
        borderBottom:"2px solid #1a1a1a", padding:"36px 20px 28px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle at 30% 50%,rgba(74,222,128,.07) 0%,transparent 55%)" }} />
        <div style={{ position:"relative" }}>
          <div style={{ fontSize:11, letterSpacing:"0.4em", color:"#4ade80", marginBottom:8 }}>IRON KITCHEN</div>
          <h1 style={{ fontSize:"clamp(1.8rem,5vw,3rem)", fontWeight:900, margin:"0 0 6px", color:"#fff", letterSpacing:"-0.02em" }}>
            GROCERY LIST
          </h1>
          <p style={{ fontSize:13, color:"#6b7280", margin:"0 0 20px" }}>Piggly Wiggly Oconto Falls vs. ALDI · 1 week of meals</p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            {[{label:"🐷 PIGGLY WIGGLY", val:`$${pigTotal.toFixed(2)}`, color:"#f87171", bg:"rgba(220,38,38,.1)", border:"rgba(220,38,38,.25)"},
              {label:"🛒 ALDI", val:`$${aldiTotal.toFixed(2)}`, color:"#4ade80", bg:"rgba(74,222,128,.08)", border:"rgba(74,222,128,.25)"},
              {label:"💰 YOU SAVE", val:`$${savings.toFixed(2)}`, color:"#60a5fa", bg:"rgba(59,130,246,.08)", border:"rgba(59,130,246,.25)"}].map(s=>(
              <div key={s.label} style={{ background:s.bg, border:`1px solid ${s.border}`, borderRadius:10, padding:"14px 22px", minWidth:130, textAlign:"center" }}>
                <div style={{ fontSize:10, color:s.color, letterSpacing:"0.15em", marginBottom:4 }}>{s.label}</div>
                <div style={{ fontSize:28, fontWeight:900, color:s.color }}>{s.val}</div>
                <div style={{ fontSize:10, color:"#4b5563" }}>estimated</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* tabs */}
      <div style={{ display:"flex", borderBottom:"1px solid #1a1a1a", background:"#0c0c0c" }}>
        {[["compare","📊 Compare Prices"],["list","✅ Shopping List"]].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{
            flex:1, padding:"13px", background:"none",
            border:"none", borderBottom: tab===id?"2px solid #4ade80":"2px solid transparent",
            color: tab===id?"#4ade80":"#6b7280",
            fontSize:13, fontWeight:700, cursor:"pointer",
            fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.06em", transition:"all .15s",
          }}>{label}</button>
        ))}
      </div>

      {/* category filter */}
      <div style={{ display:"flex", gap:8, padding:"12px 16px 6px", flexWrap:"wrap", justifyContent:"center", background:"#0c0c0c" }}>
        {["All",...groceryCategories].map(cat=>(
          <button key={cat} onClick={()=>setCatFilter(cat)} style={{
            padding:"5px 12px", borderRadius:999, cursor:"pointer", fontSize:11,
            fontFamily:"'Trebuchet MS',sans-serif", transition:"all .15s",
            border: catFilter===cat?"none":"1px solid #2a2a2a",
            background: catFilter===cat?(catColors[cat]||"#4ade80"):"transparent",
            color: catFilter===cat?"#fff":"#9ca3af",
            fontWeight: catFilter===cat?700:400,
          }}>{cat}</button>
        ))}
      </div>

      {/* COMPARE TAB */}
      {tab==="compare" && (
        <div style={{ maxWidth:900, margin:"0 auto", padding:"16px 16px 48px" }}>
          {groceryCategories.filter(cat=>catFilter==="All"||cat===catFilter).map(cat=>(
            <div key={cat} style={{ marginBottom:22 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                <div style={{ width:8, height:8, borderRadius:2, background:catColors[cat] }} />
                <span style={{ fontSize:10, letterSpacing:"0.18em", color:catColors[cat], fontWeight:700 }}>{cat.toUpperCase()}</span>
              </div>
              <div style={{ background:"#111", borderRadius:10, border:"1px solid #1f1f1f", overflow:"hidden" }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 100px 100px 80px", gap:8,
                  padding:"8px 16px", borderBottom:"1px solid #1a1a1a", background:"#0f0f0f" }}>
                  <span style={{ fontSize:10, color:"#4b5563", letterSpacing:"0.1em" }}>ITEM</span>
                  <span style={{ fontSize:10, color:"#f87171", letterSpacing:"0.1em", textAlign:"center" }}>🐷 PIGGLY</span>
                  <span style={{ fontSize:10, color:"#4ade80", letterSpacing:"0.1em", textAlign:"center" }}>🛒 ALDI</span>
                  <span style={{ fontSize:10, color:"#60a5fa", letterSpacing:"0.1em", textAlign:"center" }}>SAVE</span>
                </div>
                {groceryItems.filter(i=>i.category===cat).map((item,idx,arr)=>(
                  <div key={item.item} style={{ display:"grid", gridTemplateColumns:"1fr 100px 100px 80px", gap:8,
                    padding:"11px 16px", alignItems:"center",
                    borderBottom:idx<arr.length-1?"1px solid #161616":"none" }}>
                    <div>
                      <div style={{ fontSize:13, color:"#e5e7eb" }}>{item.item}</div>
                      <div style={{ fontSize:11, color:"#4b5563" }}>{item.qty}{item.note?` · ${item.note}`:""}</div>
                    </div>
                    <div style={{ textAlign:"center", fontSize:14, fontWeight:700, color:"#f87171" }}>${item.piggly.toFixed(2)}</div>
                    <div style={{ textAlign:"center", fontSize:14, fontWeight:700, color:"#4ade80" }}>${item.aldi.toFixed(2)}</div>
                    <div style={{ textAlign:"center", fontSize:13, fontWeight:700, color:"#60a5fa" }}>${(item.piggly-item.aldi).toFixed(2)}</div>
                  </div>
                ))}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 100px 100px 80px", gap:8,
                  padding:"10px 16px", background:"#0a0a0a", borderTop:"1px solid #1f1f1f" }}>
                  <span style={{ fontSize:11, color:"#6b7280", fontWeight:700 }}>SUBTOTAL</span>
                  <span style={{ textAlign:"center", fontSize:13, fontWeight:900, color:"#f87171" }}>
                    ${groceryItems.filter(i=>i.category===cat).reduce((s,i)=>s+i.piggly,0).toFixed(2)}
                  </span>
                  <span style={{ textAlign:"center", fontSize:13, fontWeight:900, color:"#4ade80" }}>
                    ${groceryItems.filter(i=>i.category===cat).reduce((s,i)=>s+i.aldi,0).toFixed(2)}
                  </span>
                  <span style={{ textAlign:"center", fontSize:13, fontWeight:900, color:"#60a5fa" }}>
                    ${groceryItems.filter(i=>i.category===cat).reduce((s,i)=>s+(i.piggly-i.aldi),0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {catFilter==="All" && (
            <div style={{ background:"#0f1a0f", border:"1px solid #1a3a1a", borderRadius:12, padding:"18px 22px", marginBottom:14 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 100px 100px 80px", gap:8, alignItems:"center" }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:900, color:"#fff" }}>GRAND TOTAL</div>
                  <div style={{ fontSize:11, color:"#6b7280" }}>All {groceryItems.length} items · 1 week</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:22, fontWeight:900, color:"#f87171" }}>${pigTotal.toFixed(2)}</div>
                  <div style={{ fontSize:9, color:"#6b7280" }}>PIGGLY WIGGLY</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:22, fontWeight:900, color:"#4ade80" }}>${aldiTotal.toFixed(2)}</div>
                  <div style={{ fontSize:9, color:"#6b7280" }}>ALDI</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:20, fontWeight:900, color:"#60a5fa" }}>${savings.toFixed(2)}</div>
                  <div style={{ fontSize:9, color:"#6b7280" }}>SAVINGS</div>
                </div>
              </div>
            </div>
          )}
          <div style={{ padding:14, background:"#111", borderRadius:8, border:"1px solid #1f1f1f" }}>
            <div style={{ fontSize:11, color:"#6b7280", lineHeight:1.7 }}>
              ⚠️ <strong style={{ color:"#9ca3af" }}>Heads up:</strong> These are estimates based on typical midwest pricing. Actual prices may vary. Always check weekly ads for deals.
            </div>
          </div>
        </div>
      )}

      {/* SHOPPING LIST TAB */}
      {tab==="list" && (
        <div style={{ maxWidth:700, margin:"0 auto", padding:"16px 16px 48px" }}>
          {checkedCount > 0 && (
            <div style={{ background:"#0f1a0f", border:"1px solid #1a3a1a", borderRadius:10,
              padding:"14px 18px", marginBottom:16,
              display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, textAlign:"center" }}>
              <div>
                <div style={{ fontSize:18, fontWeight:900, color:"#f87171" }}>${checkedPig.toFixed(2)}</div>
                <div style={{ fontSize:9, color:"#6b7280" }}>PIGGLY WIGGLY</div>
              </div>
              <div>
                <div style={{ fontSize:18, fontWeight:900, color:"#4ade80" }}>${checkedAldi.toFixed(2)}</div>
                <div style={{ fontSize:9, color:"#6b7280" }}>ALDI</div>
              </div>
              <div>
                <div style={{ fontSize:13, color:"#9ca3af", marginTop:2 }}>{checkedCount}/{groceryItems.length}</div>
                <div style={{ fontSize:9, color:"#6b7280" }}>ITEMS CHECKED</div>
              </div>
            </div>
          )}
          {checkedCount===0 && (
            <div style={{ textAlign:"center", padding:"12px", fontSize:13, color:"#4b5563", marginBottom:12 }}>
              Tap items to check them off as you shop
            </div>
          )}
          {groceryCategories.filter(cat=>catFilter==="All"||cat===catFilter).map(cat=>(
            <div key={cat} style={{ marginBottom:18 }}>
              <div style={{ fontSize:10, letterSpacing:"0.18em", color:catColors[cat], fontWeight:700, marginBottom:8 }}>{cat.toUpperCase()}</div>
              <div style={{ background:"#111", borderRadius:10, border:"1px solid #1f1f1f", overflow:"hidden" }}>
                {groceryItems.filter(i=>i.category===cat).map((item,idx,arr)=>(
                  <div key={item.item} onClick={()=>toggle(item.item)} style={{
                    display:"flex", justifyContent:"space-between", alignItems:"center",
                    padding:"12px 16px", cursor:"pointer",
                    borderBottom:idx<arr.length-1?"1px solid #161616":"none",
                    background:checked[item.item]?"#0a1a0a":"transparent",
                    transition:"background .15s",
                  }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:20, height:20, borderRadius:4, flexShrink:0,
                        border:`1px solid ${checked[item.item]?"#4ade80":"#2a2a2a"}`,
                        background:checked[item.item]?"#4ade80":"transparent",
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:12, transition:"all .15s" }}>
                        {checked[item.item]&&"✓"}
                      </div>
                      <div>
                        <div style={{ fontSize:13, color:checked[item.item]?"#6b7280":"#e5e7eb",
                          textDecoration:checked[item.item]?"line-through":"none" }}>{item.item}</div>
                        <div style={{ fontSize:11, color:"#4b5563" }}>{item.qty}</div>
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:12, color:"#f87171" }}>🐷 ${item.piggly.toFixed(2)}</div>
                      <div style={{ fontSize:12, color:"#4ade80" }}>🛒 ${item.aldi.toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]         = useState("home");
  const [recipeFilter, setRecipeFilter] = useState("All");
  const [log, setLog]           = useState([]);

  const addToLog    = (r)   => setLog(p => [...p, r]);
  const removeFromLog = (i) => setLog(p => p.filter((_,j) => j!==i));

  const isRecipePage  = typeof page === "number" && page > 0;
  const isWorkoutPage = typeof page === "string" && page.startsWith("workout-");
  const workoutDayId  = isWorkoutPage ? parseInt(page.split("-")[1]) : null;

  const activeRecipe  = isRecipePage ? recipes.find(r => r.id===page) : null;
  const activeWorkout = workoutDayId ? workoutDays.find(d => d.day===workoutDayId) : null;

  const filtered = recipeFilter==="All" ? recipes : recipes.filter(r=>r.tag===recipeFilter);

  const navItem = (label, target) => {
    const active = page===target || (target==="recipes" && isRecipePage) || (target==="workout" && isWorkoutPage);
    return (
      <button onClick={()=>setPage(target)} style={{
        background: active?"rgba(220,38,38,0.15)":"none",
        border: active?"1px solid rgba(220,38,38,0.3)":"1px solid transparent",
        color: active?"#fca5a5":"#9ca3af",
        padding:"7px 14px", borderRadius:6, cursor:"pointer",
        fontFamily:"'Trebuchet MS',sans-serif", fontSize:12, fontWeight:700,
        letterSpacing:"0.08em", transition:"all .15s", position:"relative",
      }}>
        {label}
        {target==="tracker" && log.length>0 && (
          <span style={{ position:"absolute", top:-5, right:-5, background:"#dc2626", color:"#fff",
            borderRadius:"50%", width:16, height:16, fontSize:9, fontWeight:900,
            display:"flex", alignItems:"center", justifyContent:"center" }}>{log.length}</span>
        )}
      </button>
    );
  };

  return (
    <div style={{ minHeight:"100vh", background:"#0a0a0a", fontFamily:"'Trebuchet MS',sans-serif", color:"#f0ede8" }}>

      {/* NAV */}
      <nav style={{ position:"sticky", top:0, zIndex:50, background:"rgba(10,10,10,0.95)",
        backdropFilter:"blur(12px)", borderBottom:"1px solid #1a1a1a",
        padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between", height:56 }}>
        <button onClick={()=>setPage("home")} style={{ background:"none", border:"none", cursor:"pointer",
          fontFamily:"'Trebuchet MS',sans-serif", display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:20 }}>🏋️</span>
          <span style={{ fontSize:15, fontWeight:900, color:"#fff", letterSpacing:"-0.02em" }}>IRON KITCHEN</span>
        </button>
        <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
          {navItem("RECIPES","recipes")}
          {navItem("WORKOUT","workout")}
          {navItem("TRACKER","tracker")}
          {navItem("GROCERY","grocery")}
        </div>
      </nav>

      {/* ── GROCERY PAGE ── */}
      {page==="grocery" && <GroceryPage />}

      {/* ── RECIPE DETAIL ── */}
      {activeRecipe && <RecipeDetail recipe={activeRecipe} onBack={()=>setPage("recipes")} onAdd={addToLog} />}

      {/* ── WORKOUT DAY DETAIL ── */}
      {activeWorkout && <WorkoutDetail day={activeWorkout} onBack={()=>setPage("workout")} />}

      {/* ── TRACKER PAGE ── */}
      {page==="tracker" && (
        <div style={{ maxWidth:600, margin:"0 auto", padding:"24px 16px 60px" }}>
          <h2 style={{ fontSize:24, fontWeight:900, color:"#fff", margin:"0 0 6px", letterSpacing:"-0.02em" }}>📊 Calorie Tracker</h2>
          <p style={{ fontSize:13, color:"#6b7280", margin:"0 0 20px" }}>Your recomp targets (5'10", 167lbs): 2,500 kcal · 160g protein · 250g carbs · 65g fat — when you start lifting heavy in summer, bump to ~2,700–2,800 kcal</p>
          <TrackerPanel log={log} onRemove={removeFromLog} />
        </div>
      )}

      {/* ── WORKOUT PAGE ── */}
      {page==="workout" && (
        <>
          <div style={{ background:"linear-gradient(160deg,#0f0f0f 0%,#000a1c 55%,#0f0f0f 100%)",
            borderBottom:"2px solid #1a1a1a", padding:"40px 20px 32px", textAlign:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", inset:0,
              backgroundImage:"radial-gradient(circle at 20% 50%,rgba(59,130,246,.07) 0%,transparent 55%)" }} />
            <div style={{ position:"relative" }}>
              <div style={{ fontSize:11, letterSpacing:"0.4em", color:"#3b82f6", marginBottom:10 }}>INVINCIBLE PHYSIQUE PLAN</div>
              <h1 style={{ fontSize:"clamp(2rem,6vw,3.5rem)", fontWeight:900, margin:"0 0 8px",
                letterSpacing:"-0.03em", color:"#fff", textShadow:"0 2px 30px rgba(59,130,246,.25)" }}>
                THE WORKOUT
              </h1>
              <p style={{ fontSize:13, color:"#78716c", margin:"0 0 18px", fontStyle:"italic" }}>
                5–6 day split · strength + conditioning · athletic hybrid build · difficulty 8/10
              </p>
              <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
                {[["⭐","⭐ = MVP Exercise"],["💪","Strength Days"],["⚡","Conditioning"],["🔥","Power / Explosive"]].map(([ic,lb])=>(
                  <div key={lb} style={{ background:"rgba(59,130,246,.1)", border:"1px solid rgba(59,130,246,.25)",
                    color:"#93c5fd", padding:"6px 14px", borderRadius:4, fontSize:11, fontWeight:600, letterSpacing:"0.05em" }}>
                    {ic} {lb}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px 18px 48px" }}>
            {/* target stats */}
            <div style={{ background:"#111", borderRadius:12, border:"1px solid #1f1f1f",
              padding:"18px 22px", marginBottom:24, display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:14 }}>
              {[{l:"Height",v:"5'11\"",c:"#9ca3af"},{l:"Weight Goal",v:"175 lbs",c:"#9ca3af"},
                {l:"Daily Calories",v:"3,158",c:"#f59e0b"},{l:"Protein",v:"150–180g",c:"#3b82f6"},
                {l:"Carbs",v:"300–350g",c:"#10b981"},{l:"Fats",v:"70–80g",c:"#ef4444"},
                {l:"Difficulty",v:"8 / 10",c:"#dc2626"}].map(s=>(
                <div key={s.l} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:"clamp(.9rem,2.5vw,1.2rem)", fontWeight:900, color:s.c }}>{s.v}</div>
                  <div style={{ fontSize:10, color:"#4b5563", letterSpacing:"0.1em", marginTop:2 }}>{s.l.toUpperCase()}</div>
                </div>
              ))}
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
              {workoutDays.map(d => (
                <WorkoutCard key={d.day} day={d} onClick={()=>setPage(`workout-${d.day}`)} />
              ))}
            </div>
          </div>
        </>
      )}

      {/* ── HOME ── */}
      {page==="home" && (
        <>
          <div style={{ background:"linear-gradient(160deg,#0f0f0f 0%,#1c0800 55%,#0f0f0f 100%)",
            borderBottom:"2px solid #1a1a1a", padding:"44px 20px 36px", textAlign:"center",
            position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", inset:0,
              backgroundImage:"radial-gradient(circle at 20% 50%,rgba(220,38,38,.07) 0%,transparent 55%), radial-gradient(circle at 80% 50%,rgba(220,38,38,.05) 0%,transparent 55%)" }} />
            <div style={{ position:"relative" }}>
              <div style={{ fontSize:11, letterSpacing:"0.4em", color:"#dc2626", marginBottom:10 }}>THE BUDGET LIFTER'S</div>
              <h1 style={{ fontSize:"clamp(2.4rem,7vw,4.5rem)", fontWeight:900, margin:"0 0 8px",
                letterSpacing:"-0.03em", color:"#fff", textShadow:"0 2px 30px rgba(220,38,38,.25)" }}>
                IRON KITCHEN
              </h1>
              <p style={{ fontSize:13, color:"#78716c", margin:"0 0 22px", fontStyle:"italic" }}>
                Fueling the Invincible physique — on a budget
              </p>
              <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
                <button onClick={()=>setPage("recipes")} style={{ padding:"11px 24px", background:"#dc2626",
                  border:"none", borderRadius:6, color:"#fff", fontSize:13, fontWeight:700,
                  cursor:"pointer", fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.08em" }}>
                  📋 VIEW RECIPES
                </button>
                <button onClick={()=>setPage("workout")} style={{ padding:"11px 24px", background:"rgba(59,130,246,.15)",
                  border:"1px solid rgba(59,130,246,.3)", borderRadius:6, color:"#93c5fd", fontSize:13, fontWeight:700,
                  cursor:"pointer", fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.08em" }}>
                  💪 VIEW WORKOUT
                </button>
                <button onClick={()=>setPage("tracker")} style={{ padding:"11px 24px", background:"rgba(74,222,128,.1)",
                  border:"1px solid rgba(74,222,128,.2)", borderRadius:6, color:"#86efac", fontSize:13, fontWeight:700,
                  cursor:"pointer", fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.08em" }}>
                  📊 CALORIE TRACKER
                </button>
                <button onClick={()=>setPage("grocery")} style={{ padding:"11px 24px", background:"rgba(250,204,21,.08)",
                  border:"1px solid rgba(250,204,21,.2)", borderRadius:6, color:"#fde68a", fontSize:13, fontWeight:700,
                  cursor:"pointer", fontFamily:"'Trebuchet MS',sans-serif", letterSpacing:"0.08em" }}>
                  🛒 GROCERY LIST
                </button>
              </div>
            </div>
          </div>

          {/* quick stats */}
          <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px 18px 0" }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:12, marginBottom:32 }}>
              {[{icon:"🍽️",val:"30",label:"Recipes"},{icon:"💰",val:"<$2.50",label:"Per Meal"},
                {icon:"💪",val:"6",label:"Workout Days"},{icon:"🔥",val:"2,500",label:"Daily Calories"},
                {icon:"🥩",val:"160g",label:"Daily Protein"},{icon:"🛒",val:"$79.57",label:"ALDI Weekly"}].map(s=>(
                <div key={s.label} style={{ background:"#111", borderRadius:8, border:"1px solid #1f1f1f",
                  padding:"16px", textAlign:"center" }}>
                  <div style={{ fontSize:24, marginBottom:6 }}>{s.icon}</div>
                  <div style={{ fontSize:18, fontWeight:900, color:"#fff" }}>{s.val}</div>
                  <div style={{ fontSize:10, color:"#6b7280", letterSpacing:"0.1em", marginTop:2 }}>{s.label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ── RECIPES PAGE ── */}
      {page==="recipes" && (
        <>
          <div style={{ display:"flex", gap:8, padding:"16px 20px 8px", justifyContent:"center",
            flexWrap:"wrap", background:"#0c0c0c", borderBottom:"1px solid #141414" }}>
            {TAGS.map(t=>(
              <button key={t} onClick={()=>setRecipeFilter(t)} style={{
                padding:"7px 16px", borderRadius:999, cursor:"pointer", fontSize:12,
                fontFamily:"'Trebuchet MS',sans-serif", transition:"all .15s", letterSpacing:"0.04em",
                border: recipeFilter===t?"none":"1px solid #2a2a2a",
                background: recipeFilter===t?(TAG_COLORS[t]||"#dc2626"):"transparent",
                color: recipeFilter===t?"#fff":"#9ca3af",
                fontWeight: recipeFilter===t?700:400,
              }}>
                {TAG_ICONS[t]||"🍽️"} {t}
              </button>
            ))}
          </div>
          <div style={{ textAlign:"center", padding:"10px", fontSize:11, color:"#374151", letterSpacing:"0.08em" }}>
            {filtered.length} RECIPES
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",
            gap:14, padding:"4px 18px 48px", maxWidth:1200, margin:"0 auto" }}>
            {filtered.map(r=>(
              <RecipeCard key={r.id} recipe={r} onClick={()=>setPage(r.id)} />
            ))}
          </div>
          <div style={{ background:"#0c0c0c", borderTop:"1px solid #141414",
            padding:"14px 20px", textAlign:"center", fontSize:11, color:"#374151", letterSpacing:"0.04em" }}>
            💡 Bulk buy: rice 10lb ~$6 · oats 42oz ~$4 · eggs 18pk ~$3.50 · frozen veggies beat fresh on price
          </div>
        </>
      )}
    </div>
  );
}
