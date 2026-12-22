# Illustrated field guide review

## First pass: two independent reviewers

The fictional activity-book editor and clear-line art director reviewed the previous source and illustrations independently.

- **Activity-book editor:** delete reward framing, checkmarks, scorekeeping, chapter labels, duplicate slogans, and dashboard navigation. Start on a real move. Branch the map from the toe stall to a natural next move and circle play. Permit hand catches and resets.
- **Comic art director:** shrink the interface, not the drawings. The existing three-panel strip was unreadable when compressed to a 390px screen. Separate the original panels for mobile and commission a cast scene showing different ages, distinct clothing, and a real toe stall. Require pictures for both branches. The connections on the map should be understated.

## Revision

- Removed all badge, challenge, score, and stored-progress UI and code. No prerequisites lock a move.
- Reduced the cover to an actionable invitation, cast illustration and link to the toe stall. The map has one root, two visible branches, and the group-play destination.
- Enlarged the previously generated toe-stall panels rather than recreating the art. Reduced copy to short action captions.
- Commissioned a scene of eight fictional friends and companion illustrations for control.
- Rejected an illustration panel with a floating shoe: an anatomically misleading depiction is worse than a missing picture. The remaining two pictures show real drop and stall positions.
- Kept the stitched footbag logo and prior circle illustration. Changed the links to a trick map and next/previous moves, with aliases for earlier printed links.
- Reframed group play around passing and restarting, not winning.

## Second-pass acceptance

Review the live site at 390px: characters must be recognizable, limbs attached, bag and shoe contact readable, map branches clear, captions sufficient, no horizontal overflow, and every link navigable.

## Second-pass result

Both independent reviewers accepted the revision. The activity-book editor suggested keeping one brief safety cue, which was added before the first drop. The art director examined the eight-person cast and the regenerated pop-and-catch drawing and accepted the anatomy and action. The second image in Both feet was mirrored on the art director's recommendation to make the opposite foot visually distinct.

Mobile QA against the deployed page at 390 × 844 found a cached stylesheet mismatch. A versioned stylesheet and script fixed it. Re-check confirmed the visible sheet and illustrations, all five routes, zero horizontal overflow, navigation from toe stall through both branches to circle play, browser back, and return to the map. No human completion or score tracking remains.
