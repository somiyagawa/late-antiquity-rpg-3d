# Third-person exploration / 徒歩視点

This hosted release adds an original third-person mode to the existing historical RPG. It does not reproduce another game's interface, characters, missions or assets. It does not alter the third-century chronology, architectural reconstruction, dialogue, quests, saved coordinates, or walkable tile grid.

- The new walk view is the default unless the player has previously disabled it. V or the 徒歩視点 / Walk view button toggles it. The normal overhead and landmark controls retain the original mode.
- WASD or arrows move with the camera orientation. Hold Shift to run. The existing dash and sandals settings apply. F, Space and the existing action button use the existing interaction system. Drag with a mouse or finger to rotate the view. Use the wheel, pinch or zoom buttons to change the follow distance.
- The camera follows Addā at a lower height with a wider field of view. It shortens near walls and terrain and extends smoothly when clear. Scripted conversations retain their cinematic camera.
- The minimap reads the actual local grid, quest objective, character positions and entrances. The gold dotted line indicates the direction of the current objective, not a collision-free route. Clicking the map opens the established local guide, which calculates a walkable route. The map uses local grid orientation; it does not assert geodetic north. On small screens it yields to dialogue or touch controls.
- At the Antonine Baths in Carthage, the existing eight granite supports and pool plan are retained. Original polychrome geometric floor medallions, border panels, coping accents and a small moving crowd of fictional visitors were added as explicitly interpretive scene dressing, not evidence of the excavated decoration or a specific historical gathering.
- The optional walk camera requires WebGL 2. The compatible plan renderer remains available. Existing map-cell movement, animation, geometry and location transitions remain.
- The hosted camera and UI edits are reversibly applied by `scripts/open_world.py` from the source snippets; archived standalone source digests are preserved. Run `node scripts/test_open_world.cjs` for camera geometry, source syntax, and build checks.

日本語・英語の操作表示を追加し、コイネーとコプト語の画面では現段階では英語の補助表示を使います。既存の地形・史料の表示やゲーム進行は変えていません。

移動・視点・跳躍の現在の操作は `docs/free-movement.md` を参照してください。
