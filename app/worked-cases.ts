type Case = {title:string;steps:string[];result:string};
export const workedCases:Record<string,Case[]>={
 'cooking:Knife skills from the beginning':[{title:'Turn a rolling carrot into repeatable pieces',steps:[
  'Secure a clean board so it cannot slide. Wash the carrot, trim it as appropriate, and make a stable flat surface before working on a rolling section. If the ingredient feels unstable, stop and reposition it.',
  'Cut a short section into planks of similar thickness, then stack only as many as you can control safely. Cut those into sticks, then across into pieces. Keep the guiding fingertips curled back and never reach into the blade’s path to rescue a falling piece.',
  'Spread ten pieces apart. Compare the largest and smallest in all three dimensions; matching only the top-down outline can hide differences in thickness. Repeat slowly with attention to the dimension that varied most.',
  'Cook a small batch and check several pieces together. If the small pieces are soft while the largest remain firm, the cut-size difference has a practical consequence. Speed is not the measure of success in this exercise.'
 ],result:'The board and ingredient remain stable, your hands remain clear of the blade path, and similar-sized pieces reach the desired texture together.'}],
 'cooking:Read a recipe like a cook':[{title:'Find the dependencies before dinner starts',steps:[
  'Imagine a meal with rice, roasted vegetables, and a pan sauce. Read every method before starting and identify the longest unattended task. Rice resting after cooking is part of the sequence, not spare time that can always be removed.',
  'Mark instructions that consume a previously prepared item: reserved liquid, chopped herbs, warmed stock, or divided oil. Put a container beside any ingredient whose remaining portion is needed later so it is not accidentally used all at once.',
  'Work backward from serving. Start the oven and rice when appropriate, prepare the vegetables, and leave the fast pan sauce near the end. Do not begin reducing a sauce while the liquid you need is still frozen.',
  'Write your actual sequence after the meal. Compare where you waited with where you rushed. Move one preparation earlier next time; do not assume that chopping everything hours ahead is automatically the best workflow.'
 ],result:'The components are ready close together, and the time-sensitive steps have their next ingredient within reach.'}],
 'cooking:Browning: moisture, space, and contact':[{title:'Compare a crowded mushroom pan with a single layer',steps:[
  'Use the same kind of mushroom, similar slices, and the same pan for both trials. Prepare one small batch and a second that crowds the pan. Keep oil and heat comparable, adjusting safely if the pan overheats.',
  'Watch the initial water release. In the crowded trial, liquid can pool because the pan receives more water than it can evaporate at once. Stirring constantly moves the mushrooms but does not remove that water.',
  'In the smaller batch, allow contact with the pan rather than moving every slice continuously. Turn a sample after color begins to develop. Compare color, firmness, and the amount of pooled liquid rather than simply comparing elapsed time.',
  'If both batches scorch, the comparison is no longer about crowding alone: reduce the heat and repeat. If both stay pale but become tender, inspect surface water, pan loading, and whether you allowed enough contact after evaporation.'
 ],result:'You can distinguish a moisture-management problem from excessive heat and choose batch size as an intentional control.'}],
 'cooking:Use a food thermometer properly':[{title:'Check the center instead of the hot surface',steps:[
  'Identify the probe’s sensing area from its instructions. Some instruments sense near the tip; others need a longer section inserted. An infrared surface reading is not an internal-temperature measurement.',
  'For a thick item, place the sensing region in the thickest central area, avoiding bone and the pan. For a thin item, insertion from the side may help keep the sensing area within the food. Wait for the instrument’s reading to stabilize.',
  'Check more than one location, especially when pieces vary in thickness. A reading near the surface may be higher than the coldest interior. Clean the probe appropriately between checks to avoid transferring raw juices.',
  'Compare the result with the current ingredient-specific safe endpoint, including any required rest. Then evaluate texture separately. A braise can be safely heated but still need more gentle cooking to become tender.'
 ],result:'You know what part of the food was measured and can explain why that location and safety endpoint were chosen.'}],
 'photography:Depth of field in practice':[{title:'Three objects, one focus point',steps:[
  'Place three objects at different distances, with enough lateral separation to see each. Support the camera and focus on the middle object. Keep camera position, focal length, and focus distance unchanged throughout the first comparison.',
  'Make frames at a wide and a smaller aperture, compensating exposure without introducing camera shake. With a still subject and stable support, a longer shutter duration can compensate for the smaller aperture. Review the files rather than relying solely on the live preview.',
  'Compare the near and far objects at the same magnification. The smaller aperture should generally increase the acceptable sharpness range, but it does not move the exact focus plane. Very small apertures can reduce fine-detail sharpness through diffraction.',
  'Now change only camera-to-subject distance for a separate comparison. Do not combine this with the first trial and attribute every change to aperture. If your phone uses portrait-mode blur, compare with that processing disabled where possible.'
 ],result:'You can separate the chosen focus plane from the range that appears acceptably sharp and explain the exposure tradeoff.'}],
 'photography:Focus modes and autofocus areas':[{title:'Static subject versus a person walking toward you',steps:[
  'For a stationary object, use a single-focus mode and place the active focus area on the detail that matters. Make a frame, then inspect that detail at useful magnification. Avoid letting the camera choose a bright background object instead.',
  'For an approaching person, choose continuous autofocus and an appropriate tracking area or subject detection mode. Keep the intended subject in the tracking region and make a short sequence. Use a shutter duration that makes subject motion a separate, controlled issue.',
  'Inspect several frames. If the background is sharp while the face is not, the focus system may have selected the wrong subject. If the whole person has a directional smear while the background is stable, movement during exposure may be the dominant problem.',
  'Change one setting in response to that diagnosis: focus-area placement for incorrect selection, or shutter duration for motion blur. Menu names and tracking capabilities vary; use the manual for your actual camera.'
 ],result:'You diagnose missed focus separately from motion blur and select focus behavior for a stationary or changing distance.'}],
 'photography:Use the histogram':[{title:'A bright window behind a darker subject',steps:[
  'Photograph a room with a bright window and a subject away from it. Review the histogram together with the image. A peak at the bright end may represent the window; it does not tell you whether the face is well placed.',
  'Reduce exposure and inspect whether important window detail returns. If the subject becomes too dark, recognize the scene’s contrast problem rather than searching for a histogram shape that makes everything correct.',
  'Choose an intentional solution: change the framing, move the subject into better light, add appropriate fill, or accept loss of unimportant window detail. A still scene may permit bracketing, but subject movement and merging artifacts must be considered.',
  'Remember that many camera histograms reflect a processed preview rather than the full RAW data. Use them as useful warnings and verify important detail in your actual editing workflow.'
 ],result:'You connect the graph to specific image regions and distinguish intentional clipping from lost detail that matters.'}],
 'photography:Read natural light':[{title:'Rotate around one window',steps:[
  'Place a simple matte object near a window and turn off a competing room light. Make one frame with the window behind the camera, another with the window to the side, and another toward the back of the subject.',
  'Keep framing and the intended subject brightness comparable. Observe which direction reveals texture, which flattens it, and which creates a bright edge or silhouette. This comparison is about direction, not a contest for the brightest photograph.',
  'Move the subject farther from the window for a separate test. Inspect the relationship of direct window light to room reflections and background brightness. Do not assume that the window’s apparent size and the scene contrast remain unchanged.',
  'Use white card to add reflected fill only after you have understood the baseline. Compare at a consistent viewing brightness and save the arrangement that supports the intended mood.'
 ],result:'You can explain a lighting choice in terms of direction, shadow shape, contrast, and background relationship.'}],
 'video:Record clean dialogue':[{title:'Fix a hollow interview before recording the whole conversation',steps:[
  'Record a normal sentence with the microphone at the initial position. Listen on headphones to the file, not just the room. Note whether the main problem is reflections, background hum, clothing rustle, wind, or clipped peaks.',
  'For excessive room sound, move a suitable microphone closer while keeping it safely out of the frame or appropriately mounted. Repeat the same sentence at the same speaking level. Compare recordings at matched listening loudness so louder does not automatically seem better.',
  'If reflections remain distracting, try another position or a quieter, less reflective room. Add safe soft furnishings where useful. Check whether a refrigerator, fan, or traffic changes during recording; a short silent pause can reveal the background clearly.',
  'Check a louder line and ordinary head movement before the interview. Monitor throughout, and capture room tone afterward. Save a note about microphone position so pickups can match the original perspective.'
 ],result:'The voice is intelligible and consistent, with no avoidable overload or rubbing noise. You can name which placement or room change improved it.'}],
 'video:Coverage for a simple scene':[{title:'Someone receives a note, reads it, and leaves',steps:[
  'Record a complete wide take that shows the person, the note, and the exit. Leave a little time before the action begins and after it ends. This master establishes geography and provides a usable spine for the edit.',
  'Record a closer view of the pickup and opening action, including overlapping movement from before the intended cut. Note which hand holds the paper and its orientation. A close-up beginning after the action is complete cannot supply the same cut point.',
  'Record the reaction and the decision to leave. Preserve screen direction and the important object positions. Capture necessary paper handling or room sound clearly rather than assuming music will hide all gaps.',
  'Assemble a rough sequence using ordinary cuts. If the story only works when you explain it aloud, identify the missing information or reaction. Add a specific pickup rather than collecting several decorative angles.'
 ],result:'A viewer understands what happened, why the reaction matters, and where the person goes without confusion at the cuts.'}],
 'video:Use J-cuts and L-cuts':[{title:'Let the reaction carry the end of a sentence',steps:[
  'Place two compatible interview or dialogue shots on a timeline. Begin with a straight cut where picture and sound switch together. Listen for whether the spoken thought feels abruptly divided.',
  'For an L-cut, keep the first speaker’s sound continuing while the picture changes to the listener. Choose a reaction that actually belongs to the exchange; an unrelated expression can distort the meaning.',
  'For a J-cut into a new location, begin the incoming sound before revealing its picture. Compare a short lead with a longer one. The audience should gain anticipation or continuity, not confusion about who is speaking.',
  'Check for clipped syllables, abrupt room-tone changes, and overlapping words. Use appropriate audio handles and small transitions where needed, but do not smooth away a factual contradiction.'
 ],result:'The offset between picture and sound has a clear storytelling purpose, and the dialogue remains intelligible and faithful to its context.'}],
 'video:Media management and verified backups':[{title:'Offload a card without trusting a progress bar',steps:[
  'Choose a consistent folder structure with project, date, camera, and card identifiers. Copy the complete card structure when the format relies on sidecar files or a particular directory layout. Do not rename individual camera files casually before understanding the format.',
  'Create at least two copies on separate storage devices before considering card reuse. Verify the transfer with checksums or a trusted verification workflow; a folder appearing in a file manager does not prove every byte copied correctly.',
  'Open representative clips and check duration, picture, and sound in the intended editing software. This playback check complements byte verification: a perfectly copied source file can itself contain a recording problem.',
  'Record the card identifier, destinations, and verification result. Keep original media separate from proxies and exports. Reuse the card only after your production’s backup policy is satisfied and the copies are independently available.'
 ],result:'You can locate the original media, demonstrate verified copies, and distinguish source files from replaceable working files.'}],
 'drawing:One-point perspective':[{title:'Construct an open hallway with a centered view',steps:[
  'Draw a rectangle for the far wall and place a horizon through it. Put one vanishing point on that horizon. Draw lines from the wall’s four corners outward to establish floor, ceiling, and side-wall boundaries.',
  'Place a doorway on a side wall. Its vertical edges stay vertical in this level-view construction; its top and bottom follow the wall’s depth direction toward the vanishing point. Do not aim the doorway’s verticals at that point.',
  'Add a second doorway farther away, using perspective construction to compare height and placement rather than simply making an arbitrary smaller rectangle. Keep detail minimal until the main room structure agrees.',
  'Extend a few depth edges lightly as a check. If they miss the chosen point, correct the family of edges responsible. Then add a floor object as a simple box whose placement and scale agree with the room.'
 ],result:'The room reads consistently in depth, and you can identify which edges converge and which remain parallel in the picture.'}],
 'drawing:Build a value scale':[{title:'Use a five-step scale to simplify a cup',steps:[
  'Create five patches from paper white to a dark mark your pencil can produce without damaging the surface. Establish the middle value, then place the two intermediate steps. Compare the whole sequence under steady light.',
  'Place a matte cup under one lamp. Squint and assign its largest observed regions to your available steps: background, light-facing body, turning area, shadow side, and the darkest small accent may not all require separate values.',
  'Make a small study using only flat patches first. If the cup’s shape is unclear, revise the grouping or boundaries before blending. A polished gradient will not fix an incorrectly placed shadow shape.',
  'Add a limited transition only after the flat study reads. Compare at thumbnail size and ask whether the value structure survived the added rendering.'
 ],result:'You use the scale as a decision aid, not merely as a warm-up, and the cup remains readable without unlimited shades.'}],
 'drawing:Measure proportion by comparison':[{title:'Check a mug without trusting the handle symbol',steps:[
  'Keep your head in a consistent position and choose the mug body’s width as a reference unit. Estimate overall height relative to that width, then mark a light enclosing shape on the paper.',
  'Locate where the handle begins and ends using horizontal alignments across the body. Compare the empty space inside the handle, especially its widest point and main diagonal. This gives a check independent of your idea of a typical mug.',
  'Compare the top opening’s width and visible depth, then the bottom placement. If the body is too tall, correct that major relationship before polishing the handle attachment.',
  'Make a second small drawing with only the enclosing shape, handle gap, and opening. The reduced version should be more accurate, not simply less detailed.'
 ],result:'Several independent relationships support the same construction, and correcting a major proportion improves the whole drawing.'}],
 'drawing:Separate light from shadow':[{title:'Two-value study of a folded paper form',steps:[
  'Fold paper into a few broad planes and light it from one side. Choose a viewpoint where some planes face the light and others turn away. Keep both the lamp and your viewpoint fixed.',
  'Outline the largest light and shadow groups with a light construction line. Fill the shadow family with one even value, including separate pieces only when the observation requires them. Leave the light family as paper.',
  'Compare the study with the object while squinting. If a shadow plane appears broken into decorative patches, regroup the small variations. Reflected light may be visible within it without needing a new value in this exercise.',
  'Repeat with the light moved to the other side. Predict which planes will change family before drawing, then compare the prediction with the actual illumination.'
 ],result:'The planes and light direction remain understandable in two values, and you can predict the effect of moving the source.'}],
};
