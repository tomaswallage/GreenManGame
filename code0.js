gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1= [];
gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2= [];
gdjs.Untitled_32sceneCode.GDGroundTileObjects1= [];
gdjs.Untitled_32sceneCode.GDGroundTileObjects2= [];
gdjs.Untitled_32sceneCode.GDBackgroundObjects1= [];
gdjs.Untitled_32sceneCode.GDBackgroundObjects2= [];
gdjs.Untitled_32sceneCode.GDNewTiledSprite2Objects1= [];
gdjs.Untitled_32sceneCode.GDNewTiledSprite2Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1= [];
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects2= [];
gdjs.Untitled_32sceneCode.GDobjectObjects1= [];
gdjs.Untitled_32sceneCode.GDobjectObjects2= [];
gdjs.Untitled_32sceneCode.GDleftWaypointObjects1= [];
gdjs.Untitled_32sceneCode.GDleftWaypointObjects2= [];
gdjs.Untitled_32sceneCode.GDrightWaypointObjects1= [];
gdjs.Untitled_32sceneCode.GDrightWaypointObjects2= [];
gdjs.Untitled_32sceneCode.GDFireObjects1= [];
gdjs.Untitled_32sceneCode.GDFireObjects2= [];
gdjs.Untitled_32sceneCode.GDCarsObjects1= [];
gdjs.Untitled_32sceneCode.GDCarsObjects2= [];
gdjs.Untitled_32sceneCode.GDRedExplosionObjects1= [];
gdjs.Untitled_32sceneCode.GDRedExplosionObjects2= [];
gdjs.Untitled_32sceneCode.GDsomethingObjects1= [];
gdjs.Untitled_32sceneCode.GDsomethingObjects2= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGreen_95959595ManObjects1Objects = Hashtable.newFrom({"Green_Man": gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRed_95959595ManObjects1Objects = Hashtable.newFrom({"Red_Man": gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleftWaypointObjects1Objects = Hashtable.newFrom({"leftWaypoint": gdjs.Untitled_32sceneCode.GDleftWaypointObjects1});
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1 */
gdjs.copyArray(runtimeScene.getObjects("leftWaypoint"), gdjs.Untitled_32sceneCode.GDleftWaypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRed_95959595ManObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleftWaypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRed_95959595ManObjects1Objects = Hashtable.newFrom({"Red_Man": gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDrightWaypointObjects1Objects = Hashtable.newFrom({"rightWaypoint": gdjs.Untitled_32sceneCode.GDrightWaypointObjects1});
gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1 */
gdjs.copyArray(runtimeScene.getObjects("rightWaypoint"), gdjs.Untitled_32sceneCode.GDrightWaypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRed_95959595ManObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDrightWaypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRed_95959595ManObjects1Objects = Hashtable.newFrom({"Red_Man": gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGreen_95959595ManObjects1Objects = Hashtable.newFrom({"Green_Man": gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDFireObjects1Objects = Hashtable.newFrom({"Fire": gdjs.Untitled_32sceneCode.GDFireObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGreen_95959595ManObjects2Objects = Hashtable.newFrom({"Green_Man": gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2});
gdjs.Untitled_32sceneCode.asyncCallback10826340 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Fire"), gdjs.Untitled_32sceneCode.GDFireObjects2);

gdjs.copyArray(asyncObjectsList.getObjects("Green_Man"), gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2);

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDFireObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDFireObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGreen_95959595ManObjects2Objects, 0, 0, "");
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(10826340, gdjs.Untitled_32sceneCode.asyncCallback10826340);
gdjs.Untitled_32sceneCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
for (const obj of gdjs.Untitled_32sceneCode.GDFireObjects1) asyncObjectsList.addObject("Fire", obj);
for (const obj of gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1) asyncObjectsList.addObject("Green_Man", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback10826340(runtimeScene, asyncObjectsList)), 10826340, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Green_Man"), gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGreen_95959595ManObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(+(1));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red_Man"), gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[k] = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red_Man"), gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[k] = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("leftWaypoint"), gdjs.Untitled_32sceneCode.GDleftWaypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("rightWaypoint"), gdjs.Untitled_32sceneCode.GDrightWaypointObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDleftWaypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDleftWaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDrightWaypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDrightWaypointObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green_Man"), gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1);
gdjs.copyArray(runtimeScene.getObjects("Red_Man"), gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRed_95959595ManObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDGreen_95959595ManObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1 */
gdjs.Untitled_32sceneCode.GDFireObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDFireObjects1Objects, 450, 85, "endGame");
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1[i].getBehavior("PlatformerObject").ignoreDefaultControls(true);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets/rsf_studios-car-crash-swerving-and-crash-592672.mp3", false, 100, 1);
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGroundTileObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGroundTileObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDBackgroundObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBackgroundObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDobjectObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDobjectObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDleftWaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDleftWaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDrightWaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDrightWaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFireObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFireObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDCarsObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDCarsObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRedExplosionObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRedExplosionObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDsomethingObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDsomethingObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList3(runtimeScene);
gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGreen_9595ManObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGroundTileObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGroundTileObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDBackgroundObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBackgroundObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRed_9595ManObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDobjectObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDobjectObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDleftWaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDleftWaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDrightWaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDrightWaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFireObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFireObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDCarsObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDCarsObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRedExplosionObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRedExplosionObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDsomethingObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDsomethingObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
