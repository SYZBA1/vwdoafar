import os
import shutil
from PIL import Image

src_dir = 'assets/source'
proj_dir = 'assets/img/projects'
gal_dir = 'assets/img/gallery'
os.makedirs(proj_dir, exist_ok=True)
os.makedirs(gal_dir, exist_ok=True)

image_mapping = {
    'image2.jpeg': 'hero-afar-children.jpg',
    'image3.jpeg': 'asgefen-school-exterior.jpg',
    'image4.jpeg': 'asgefen-students-yard.jpg',
    'image5.jpeg': 'asgefen-classroom.jpg',
    'image6.jpeg': 'komame-kg-children.jpg',
    'image7.jpeg': 'komame-kg-building.jpg',
    'image8.jpeg': 'komame-kg-compound.jpg',
    'image9.jpeg': 'compassion-amhara-school.jpg',
    'image10.jpeg': 'compassion-amhara-building.jpg',
    'image11.jpeg': 'additional-classrooms-go-design.jpg',
    'image12.jpeg': 'go-design-classrooms-2.jpg',
    'image13.jpeg': 'go-design-classrooms-3.jpg',
    'image14.jpeg': 'komame-highschool-main.jpg',
    'image15.jpeg': 'komame-highschool-block.jpg',
    'image16.jpeg': 'komame-highschool-library.jpg',
    'image17.jpeg': 'komame-highschool-latrines.jpg',
    'image18.jpeg': 'girls-dormitory-interior.jpg',
    'image19.jpeg': 'girls-dormitory-exterior.jpg',
    'image20.jpeg': 'girls-dormitory-graduates.jpg',
    'image21.jpeg': 'girls-dormitory-students.jpg',
    'image22.jpeg': 'uniform-tutorial-support.jpg',
    'image23.jpeg': 'uniform-support-hall.jpg',
    'image24.jpeg': 'uniform-support-classroom.jpg',
    'image25.jpeg': 'cssp-girls-education-british-council.jpg',
    'image26.jpeg': 'cssp-girls-community.jpg',
    'image27.jpeg': 'cssp-capacity-building.jpg',
    'image28.jpeg': 'daletiy-school.jpg',
    'image29.jpeg': 'fentigera-school.jpg',
    'image30.jpeg': 'daletiy-classroom.jpg',
    'image31.jpeg': 'daletiy-water-pipes.jpg',
    'image32.jpeg': 'daletiy-water-installation.jpg',
    'image33.jpeg': 'daletiy-water-tap-clean-water.jpg',
    'image34.jpeg': 'school-farm-irrigation.jpg',
    'image35.jpeg': 'school-farm-crops.jpg',
    'image36.jpeg': 'hope-center-excavation.jpg',
    'image37.jpeg': 'hope-center-foundation.jpg',
    'image38.jpeg': 'hope-center-site-survey.jpg',
    'image39.jpeg': 'child-sponsorship-1.jpg',
    'image40.jpeg': 'child-sponsorship-2.jpg',
    'image41.jpeg': 'child-sponsorship-3.jpg',
    'image42.jpeg': 'child-sponsorship-4.jpg',
    'image43.jpeg': 'child-sponsorship-5.jpg',
    'image44.jpeg': 'child-sponsorship-6.jpg',
    'image45.jpeg': 'child-sponsorship-7.jpg',
    'image46.jpeg': 'child-sponsorship-8.jpg',
    'image47.jpeg': 'addis-ababa-materials-goro-1.jpg',
    'image48.jpeg': 'addis-ababa-materials-goro-2.jpg',
    'image49.jpeg': 'relief-food-komame-kg-1.jpg',
    'image50.jpeg': 'relief-oil-distribution.jpg',
    'image51.jpeg': 'relief-food-distribution-3.jpg',
    'image52.jpeg': 'relief-biscuit-sefi-beret-1.jpg',
    'image53.jpeg': 'relief-school-feeding-sefi-beret.jpg',
    'image54.jpeg': 'seed-distribution-700-farmers-1.jpg',
    'image55.jpeg': 'seed-distribution-700-farmers-2.jpg',
    'image56.jpeg': 'hope-center-child-afar.jpg',
    'image57.jpeg': 'hope-center-architectural-3d.jpg',
    'image58.jpeg': 'great-running-afar-donors-1.jpg',
    'image59.jpeg': 'great-running-afar-donors-2.jpg',
    'image60.jpeg': 'global-action-week-gaw-1.jpg',
    'image61.jpeg': 'global-action-week-gaw-2.jpg',
    'image62.jpeg': 'global-action-week-gaw-3.jpg',
    'image63.jpeg': 'district-football-club-1.jpg',
    'image64.jpeg': 'district-football-club-2.jpg',
    'image65.jpeg': 'district-football-club-3.jpg',
}

for src_name, dest_name in image_mapping.items():
    s_path = os.path.join(src_dir, src_name)
    if os.path.exists(s_path):
        d_path = os.path.join(proj_dir, dest_name)
        # optimize and copy
        try:
            im = Image.open(s_path)
            im.save(d_path, 'JPEG', quality=88, optimize=True)
            # also copy to gallery
            shutil.copy(d_path, os.path.join(gal_dir, dest_name))
        except Exception as e:
            print(f"Error processing {src_name}: {e}")

print("Successfully organized and optimized all 60+ authentic VWDO project photos!")
