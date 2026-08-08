//vairiaveis
let trex;
let trexImg;
let ground;
let groundImg;
let invisibleGround;
let cloud;
let cloudImage;
let cloudsGroup;
let obstacle1,obstacle2,obstacle3,obstacle4,obstacle5,obstacle6;
let obstacleGroup
let score = 0;
let trexCollided;
let gameOver;
let gameOverImg;
let restart;
let restartImg;
let jumpSound;
let dieSound;
let checkPointSound;
let nextCheckPoint = 1000;

const PLAY = 1;
const END = 0;
let gameState = PLAY;


function preload(){
    //carregamento das imagens
    trexImg = loadAnimation("trex1.png","trex3.png","trex4.png");
    trexCollided = loadAnimation("trex_collided.png")

    groundImg = loadImage("ground2.png");

    cloudImage = loadImage("cloud.png");

    obstacle1 = loadImage("obstacle1.png");
    obstacle2 = loadImage("obstacle2.png");
    obstacle3 = loadImage("obstacle3.png");
    obstacle4 = loadImage("obstacle4.png");
    obstacle5 = loadImage("obstacle5.png");
    obstacle6 = loadImage("obstacle6.png");

    gameOverImg = loadImage("gameOver.png");
    restartImg = loadImage("restart.png");

    jumpSound = loadSound("jump.mp3");
    dieSound = loadSound("die.mp3");
    checkPointSound = loadSound("checkPoint.mp3");
}

function setup(){
    createCanvas(windowWidth,windowHeight);
    
    trex = createSprite(50,height - 70,20,50);
    trex.addAnimation("running",trexImg);
    trex.addAnimation("collided",trexCollided);
    trex.scale = 1;
    trex.x = 50;
    
    // o chão
    ground = createSprite(width/2,height - 74,width,20);
    ground.addImage("ground",groundImg);
    ground.scale = 2
    //chão invisivel
    invisibleGround = createSprite(width/2,height - 10,width,125);
    invisibleGround.visible = false;

    cloudsGroup = new Group();
    obstacleGroup = new Group();

    trex.setCollider("circle",0,0,40);
    //trex.debug = true;

    gameOver = createSprite(width/2,height/2);
    gameOver.addImage(gameOverImg);
    gameOver.scale = 0.5;

    restart = createSprite(width/2,height/2 + 40);
    restart.addImage(restartImg);
    restart.scale = 0.5;
}

function draw(){
    background("white");

    text("score: "+ score,width - 150,50);
    
    if(gameState === PLAY){
        ground.velocityX = -(4+3*score/1000);

        score += Math.max(1,Math.floor(getFrameRate()/60));

        if(score>=nextCheckPoint){
            checkPointSound.play();
            nextCheckPoint += 1000;
        }

        if(ground.x<0){
            ground.x = ground.width/2;
        }

        //pulo
        if(touches.length>0||keyDown("space") && trex.y >= height - 120){
            trex.velocityY = -20;
            jumpSound.play();
            touches = []
        }

        //gravidade
        trex.velocityY = trex.velocityY + 0.9;
            
        spawnClouds();

        spawnObstacles();

        if(obstacleGroup.isTouching(trex)){
            gameState = END;
            dieSound.play();
        }
        gameOver.visible = false;
        restart.visible = false;
    }else if(gameState === END){
        ground.velocityX = 0;
        obstacleGroup.setVelocityXEach(0);
        cloudsGroup.setVelocityXEach(0);
        trex.changeAnimation("collided",trexCollided);
        trex.velocityY = 0;
        obstacleGroup.setLifetimeEach(-1);
        cloudsGroup.setLifetimeEach(-1);
        gameOver.visible = true;
        restart.visible = true;
        if(touches.length>0||mousePressedOver(restart)){
            reset();
            touches = []
        }
    }
    
    //calisão
    trex.collide(invisibleGround);

    drawSprites();
}

function spawnClouds(){
    if(frameCount % 60 == 0){
        cloud = createSprite(width + 5,height + 60,40,10);
        cloud.addImage(cloudImage);

        cloud.y = Math.round(random(10,60));

        cloud.scale = 0.4;

        cloud.velocityX = -3;
        cloud.lifetime = width / 6;

        cloud.depth = trex.depth;
        trex.depth += 1;

        cloudsGroup.add(cloud);
    }
    
}

function spawnObstacles(){
    if(frameCount % 120 == 0){
        let obstacle = createSprite(width + 5,height - 87,10,40);
        let time = -(4+3*score/1000 );
        obstacle.velocityX = time
        let rand = Math.round(random(1,6));
        switch(rand){
            case 1:
                obstacle.addImage(obstacle1);
                break;
            case 2:
                obstacle.addImage(obstacle2);
                break;
            case 3:
                obstacle.addImage(obstacle3);
                break;
            case 4:
                obstacle.addImage(obstacle4);
                break;
            case 5:
                obstacle.addImage(obstacle5);
                break;
            case 6:
                obstacle.addImage(obstacle6);
                break;
            default:
                break;
        }
        obstacle.scale = 0.8;
        obstacle.lifetime = width / time
        obstacleGroup.add(obstacle);
    }

}
function reset(){
    gameState = PLAY;
    gameOver.visible = false;
    restart.visible = false;
    obstacleGroup.destroyEach();
    cloudsGroup.destroyEach();
    trex.changeAnimation("running",trexImg);
    score = 0;
}