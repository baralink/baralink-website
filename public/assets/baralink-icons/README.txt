BaraLink app icons — corrected square export
==========================================

The uploaded example contained a rounded blue tile with transparent padding.
This set uses its original B / location-pin mark and circular node, rendered
on a full-bleed square background. Relative to the previous square icon ZIP,
only the symbol artwork has been scaled down uniformly by 18% and centered.
Canvas sizes and file paths are unchanged. The background is exactly #1A1AE6;
the node is exactly #F5C518. No icon file contains pre-rounded outer corners.

ios/        Opaque square PNGs at all requested iOS sizes. Install the files
            into your Xcode/Expo asset pipeline without adding rounded corners.

android/    Opaque square Play Store and legacy launcher icons. The adaptive
            foreground PNGs contain only the white/yellow mark with transparent
            surrounding pixels. Pair each foreground with the matching solid
            indigo android-adaptive-background-<size>.png. The important mark
            stays within the central 66% Android safe zone; Android applies
            the device's launcher mask. android-adaptive-108.png shows the
            layers composited at the reference size.

android/notification/  White-only silhouettes on transparent backgrounds for
            Android status-bar notifications. Use these as smallIcon resources.

source/     Full-resolution 2048 x 2048 opaque square master.
preview.png Visual check for standard, adaptive, and notification treatments.

Do not add extra whitespace, a white backing square, rounded corners, or an
outer mask in the asset files. Platform launchers apply their own icon shape.
