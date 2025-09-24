import {Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";
import {User} from "../../users/entities/user.entity";
import {Category} from "./category.entity";
import {ApiProperty} from "@nestjs/swagger";

@Entity()
export class Post {

  @ApiProperty({description: 'Unique identifier for the post', example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6'})
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({description: 'Title of the post', example: 'My First Blog Post'})
  @Column({type: 'varchar', length: 255})
  title: string;

  @ApiProperty({description: 'Main content of the post', example: 'This is the content of my first blog post...'})
  @Column({type: 'text', nullable: true})
  content: string;

  @ApiProperty({description: 'URL of the cover image for the post', example: 'https://example.com/images/cover.jpg', required: false})
  @Column({type: 'varchar', length: 800, name: 'cover_image', nullable: true})
  coverImage: string;

  @ApiProperty({description: 'Summary of the post', example: 'A brief summary of my first blog post.', required: false})
  @Column({type: 'varchar', length: 255, nullable: true})
  summary: string;

  @ApiProperty({description: 'Indicates if the post is a draft', example: true})
  @Column({type: 'boolean', default: true, name: 'is_draft'})
  isDraft: boolean;

  @ApiProperty({description: 'Timestamp when the post was created', example: '2024-01-01T12:00:00Z'})
  @CreateDateColumn({type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at'})
  createdAt: Date;

  @ApiProperty({description: 'Timestamp when the post was last updated', example: '2024-01-02T15:30:00Z'})
  @UpdateDateColumn({type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at'})
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.posts, {nullable: false})
  @JoinColumn({name: 'user_id'})
  user: User;

  @ManyToMany(() => Category, (category=> category.posts))
  @JoinTable({
    name: 'posts_categories',
    joinColumn: {name: 'post_id', referencedColumnName: 'id'},
    inverseJoinColumn: {name: 'category_id', referencedColumnName: 'id'}
  })
  categories: Category[];
}
