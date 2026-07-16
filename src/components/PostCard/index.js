import React from "react";

import { Card, CardHeader, CardContent, CardActions, IconButton, styled, Typography, Avatar, Box, CardActionArea,SvgIcon } from "@mui/material";

import BookmarkIcon from '@mui/icons-material/Bookmark';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MessageIcon from '@mui/icons-material/Message';

const CardStyled = styled(Card)(({theme}) => ({
    marginBottom: theme.spacing(2)
}))

export default function PostCard({ post }) {
    return (
        <CardStyled>
            <CardHeader 
                avatar={<Avatar src={post.autor.avatar}/>}
                title={<Typography variant="h6">{post.title}</Typography>}
                subheader={
                    <Box sx={{display: 'flex',alignItems: "center", gap: 1}}>
                        <Typography variant="subtitle2">Avaliado Por :</Typography> 
                        <Typography variant="subtitle2">{ post.autor.name} | </Typography>
                        <Typography variant="subtitle2">{ post.date}</Typography>
                    </Box>
                }
            />
            <CardContent>
                <Typography variant="body1" sx={(theme) => ({
                    height: 'auto',
                    marginBottom: theme.spacing(2),
                    padding: '0 24px'
                })}>{post.hashtags}</Typography>
                <CardActionArea>
                    <Box component={'img'} src={post.image} sx={{height:'250px', width:'100%',borderRadius:'15px',maxWidth:'100%'}}/>
                </CardActionArea>
            </CardContent>
            <CardActions disableSpacing>
                <IconButton aria-label="Like">
                    <FavoriteIcon />
                    <Typography color="textSecondary" variant="body2">{'10'}</Typography>
                </IconButton>
                <IconButton aria-label="Message">
                    <MessageIcon />
                    <Typography color="textSecondary" variant="body2">{'20'}</Typography>
                </IconButton>
                <IconButton aria-label="favorite" sx={{marginLeft:'auto'}}>
                    <BookmarkIcon />
                </IconButton>
            </CardActions>
        </CardStyled>
    )
}